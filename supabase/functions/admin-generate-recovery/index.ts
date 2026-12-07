import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = [
  "https://ickk-create.github.io",
  "https://ahba-station.pages.dev",
];

function hasRole(profile: any, role: string) {
  return (Array.isArray(profile?.roles) && profile.roles.includes(role)) ||
    profile?.role === role;
}

function json(body: unknown, status: number, cors: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : "null",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ success: false, error: "Method not allowed" }, 405, cors);
  if (!allowedOrigins.includes(origin)) return json({ success: false, error: "Origin not allowed" }, 403, cors);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return json({ success: false, error: "Authentication required" }, 401, cors);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return json({ success: false, error: "Server configuration error" }, 500, cors);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: authError } = await userClient.auth.getUser();
    if (authError || !userData.user) {
      return json({ success: false, error: "Invalid session" }, 401, cors);
    }

    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: caller, error: callerError } = await adminClient
      .from("profiles")
      .select("role, roles, is_active")
      .eq("id", userData.user.id)
      .maybeSingle();

    if (callerError || !caller || !hasRole(caller, "super_admin") || caller.is_active !== true) {
      return json({ success: false, error: "SUPER ADMIN permission required" }, 403, cors);
    }

    const body = await req.json();
    const targetUserId = typeof body.user_id === "string" ? body.user_id.trim() : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(targetUserId)) {
      return json({ success: false, error: "Invalid target user ID" }, 400, cors);
    }

    const { data: targetProfile, error: targetProfileError } = await adminClient
      .from("profiles")
      .select("id, display_name, role, roles, is_active")
      .eq("id", targetUserId)
      .maybeSingle();

    if (targetProfileError || !targetProfile) {
      return json({ success: false, error: "Administrator account not found" }, 404, cors);
    }
    const targetRoles = Array.isArray(targetProfile.roles) ? targetProfile.roles : [targetProfile.role];
    if (!targetRoles.some((role: unknown) => ["super_admin", "ahba_admin", "league_admin"].includes(String(role)))) {
      return json({ success: false, error: "Target account is not an AHBA administrator" }, 404, cors);
    }
    if (targetProfile.is_active !== true) {
      return json({ success: false, error: "Inactive accounts cannot receive a password reset link" }, 409, cors);
    }

    const { data: targetAuth, error: targetAuthError } = await adminClient.auth.admin.getUserById(targetUserId);
    const loginId = targetAuth?.user?.email ?? "";
    if (targetAuthError || !/^[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?@auth\.ahba\.invalid$/i.test(loginId)) {
      return json({ success: false, error: "AHBA login ID could not be verified" }, 404, cors);
    }

    // Record the request before generating a recovery code. If this fails, no code is issued.
    const { data: auditStart, error: auditStartError } = await adminClient
      .from("admin_audit_logs")
      .insert({
        actor_user_id: userData.user.id,
        target_user_id: targetUserId,
        action: "password_recovery_code_requested",
        details: { target_display_name: targetProfile.display_name, target_login_id: loginId },
      })
      .select("id")
      .single();

    if (auditStartError || !auditStart?.id) {
      console.error("Recovery request audit log error:", auditStartError);
      return json({ success: false, error: "Could not record recovery request; no code was issued" }, 503, cors);
    }

    const { data: linkData, error: linkError } = await adminClient.auth.admin.generateLink({
      type: "recovery",
      email: loginId,
    });

    const recoveryCode = linkData?.properties?.email_otp;
    if (linkError || typeof recoveryCode !== "string" || !/^\\d{6}$/.test(recoveryCode)) {
      console.error("Recovery code generation failed:", linkError);
      return json({ success: false, error: "Could not generate a valid six-digit recovery code" }, 500, cors);
    }

    // Record completion separately; never disclose a link if completion cannot be audited.
    const { error: auditCompleteError } = await adminClient.from("admin_audit_logs").insert({
      actor_user_id: userData.user.id,
      target_user_id: targetUserId,
      action: "password_recovery_code_generated",
      details: {
        target_display_name: targetProfile.display_name,
        target_login_id: loginId,
        request_audit_id: auditStart.id,
      },
    });
    if (auditCompleteError) {
      console.error("Recovery completion audit log error:", auditCompleteError);
      return json({
        success: false,
        error: "Recovery code was generated but could not be securely recorded. No code was returned. Review audit logs before retrying.",
      }, 503, cors);
    }

    return json({
      success: true,
      login_id: loginId,
      display_name: targetProfile.display_name,
      recovery_code: recoveryCode,
    }, 200, cors);
  } catch (error) {
    console.error("admin-generate-recovery error:", error);
    return json({
      success: false,
      error: error instanceof Error ? error.message : "Internal server error",
    }, 500, cors);
  }
});
