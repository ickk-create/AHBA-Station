import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const TARGET_LOGIN_ID = "superadmin@auth.ahba.invalid";
const ALLOWED_ORIGINS = new Set([
  "https://ahba-station.pages.dev",
  "https://feature-supabase-game-sync.ahba-station.pages.dev",
  "https://ickk-create.github.io",
]);

function response(req: Request, body: unknown, status = 200) {
  const origin = req.headers.get("origin") ?? "";
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json",
  };
  if (ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return new Response(JSON.stringify(body), { status, headers });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") {
    if (!ALLOWED_ORIGINS.has(origin)) return new Response("Forbidden", { status: 403 });
    return new Response("ok", { headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin",
    }});
  }
  if (req.method !== "POST") return response(req, { success: false, error_code: "method_not_allowed" }, 405);
  if (!ALLOWED_ORIGINS.has(origin)) return response(req, { success: false, error_code: "origin_not_allowed" }, 403);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return response(req, { success: false, error_code: "authentication_required" }, 401);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return response(req, { success: false, error_code: "server_configuration_error" }, 500);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: callerData, error: authError } = await userClient.auth.getUser();
    if (authError || !callerData.user?.email) {
      return response(req, { success: false, error_code: "invalid_session" }, 401);
    }

    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: profile, error: profileError } = await adminClient
      .from("profiles")
      .select("role, roles, is_active")
      .eq("id", callerData.user.id)
      .maybeSingle();

    const roles = Array.isArray(profile?.roles) ? profile.roles : [profile?.role];
    if (profileError || !profile || profile.is_active !== true || !roles.includes("super_admin")) {
      return response(req, { success: false, error_code: "super_admin_required" }, 403);
    }

    const body = await req.json();
    const currentPassword = typeof body.current_password === "string" ? body.current_password : "";
    if (!currentPassword || currentPassword.length > 1024) {
      return response(req, { success: false, error_code: "current_password_required" }, 400);
    }

    if (callerData.user.email.toLowerCase() === TARGET_LOGIN_ID) {
      return response(req, { success: true, login_id: TARGET_LOGIN_ID, already_changed: true });
    }

    const passwordClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: passwordCheck, error: passwordError } = await passwordClient.auth.signInWithPassword({
      email: callerData.user.email,
      password: currentPassword,
    });
    if (passwordError || passwordCheck.user?.id !== callerData.user.id) {
      return response(req, { success: false, error_code: "current_password_incorrect" }, 400);
    }

    const { data: authUsers, error: listError } = await adminClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (listError) throw listError;
    const targetExists = authUsers.users.some(user =>
      user.id !== callerData.user.id && user.email?.toLowerCase() === TARGET_LOGIN_ID
    );
    if (targetExists) {
      return response(req, { success: false, error_code: "target_login_id_taken" }, 409);
    }

    const oldLoginId = callerData.user.email;
    const { error: updateError } = await adminClient.auth.admin.updateUserById(
      callerData.user.id,
      { email: TARGET_LOGIN_ID, email_confirm: true },
    );
    if (updateError) {
      console.error("SUPER ADMIN login ID update failed:", updateError);
      return response(req, { success: false, error_code: "login_id_update_failed" }, 400);
    }

    const { error: auditError } = await adminClient.from("admin_audit_logs").insert({
      actor_user_id: callerData.user.id,
      target_user_id: callerData.user.id,
      action: "login_id_changed",
      details: { previous_login_id: oldLoginId, new_login_id: TARGET_LOGIN_ID, change_method: "self_service" },
    });
    if (auditError) {
      console.error("Login ID audit log failed; attempting rollback:", auditError);
      const { error: rollbackError } = await adminClient.auth.admin.updateUserById(
        callerData.user.id,
        { email: oldLoginId, email_confirm: true },
      );
      if (rollbackError) console.error("Login ID rollback failed:", rollbackError);
      return response(req, { success: false, error_code: "audit_failed" }, 500);
    }

    return response(req, { success: true, login_id: TARGET_LOGIN_ID });
  } catch (error) {
    console.error("admin-change-login-id error:", error);
    return response(req, { success: false, error_code: "internal_error" }, 500);
  }
});
