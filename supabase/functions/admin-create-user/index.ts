import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = ["https://ickk-create.github.io", "https://ahba-station.pages.dev"];
const VALID = ["super_admin", "ahba_admin", "league_admin"];
const PRIMARY = ["super_admin", "ahba_admin", "league_admin"];


function generateStrongPassword(length = 48): string {
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{};':\"|<>?,./`~";
  const all = lower + upper + digits + symbols;
  const pick = (chars: string) => chars[randomIndex(chars.length)];
  const chars = [pick(lower), pick(upper), pick(digits), pick(symbols)];
  while (chars.length < length) chars.push(pick(all));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
function randomIndex(max: number): number {
  const value = new Uint32Array(1);
  crypto.getRandomValues(value);
  return value[0] % max;
}

function normalizeRoles(input: unknown): string[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.some(x => typeof x !== "string")) return null;
  const roles = [...new Set((input as string[]).map(x => x.trim().toLowerCase()))].sort();
  if (roles.some(x => !VALID.includes(x))) return null;
  const key = roles.join(",");
  if (!["super_admin", "ahba_admin", "league_admin", "league_admin,super_admin", "ahba_admin,league_admin"].includes(key)) return null;
  return roles;
}
function primaryRole(roles: string[]) {
  return PRIMARY.find(role => roles.includes(role)) ?? null;
}
function hasRole(profile: any, role: string) {
  return (Array.isArray(profile?.roles) && profile.roles.includes(role)) || profile?.role === role;
}
function json(body: unknown, status: number, cors: Record<string,string>) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : "null",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);
  if (!allowedOrigins.includes(origin)) return json({ error: "Origin not allowed" }, 403, cors);

  let createdUserId: string | null = null;
  let adminClient: ReturnType<typeof createClient> | null = null;
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "Authentication required" }, 401, cors);
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !anonKey || !serviceKey) return json({ error: "Server configuration error" }, 500, cors);

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: authError } = await userClient.auth.getUser();
    if (authError || !userData.user) return json({ error: "Invalid session" }, 401, cors);

    adminClient = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: caller, error: callerError } = await adminClient.from("profiles")
      .select("role, roles, is_active").eq("id", userData.user.id).maybeSingle();
    if (callerError || !caller || !hasRole(caller, "super_admin") || caller.is_active !== true) {
      return json({ error: "SUPER ADMIN permission required" }, 403, cors);
    }

    const body = await req.json();
    const loginId = typeof body.login_id === "string" ? body.login_id.trim().toLowerCase() : "";
    const displayName = typeof body.display_name === "string" ? body.display_name.trim() : "";
    const roles = normalizeRoles(Array.isArray(body.roles) ? body.roles : (typeof body.role === "string" ? [body.role] : []));
    const requestedLeagues = Array.isArray(body.league_ids) ? [...new Set(body.league_ids)] : [];

    if (!/^[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?@auth\.ahba\.invalid$/.test(loginId)) return json({ error: "Invalid AHBA login ID format" }, 400, cors);
    if (!displayName || displayName.length > 50) return json({ error: "Invalid display name" }, 400, cors);
    if (!roles) return json({ error: "Invalid admin role combination" }, 400, cors);
    if (requestedLeagues.some((x: unknown) => typeof x !== "string" || x.length > 100)) return json({ error: "Invalid league assignment" }, 400, cors);
    const isLeagueAdmin = roles.includes("league_admin");
    if (isLeagueAdmin && requestedLeagues.length === 0) return json({ error: "League assignment is required" }, 400, cors);
    if (!isLeagueAdmin && requestedLeagues.length > 0) return json({ error: "League assignments require LEAGUE ADMIN permission" }, 400, cors);

    const { data: allLeagues, error: leagueError } = await adminClient.from("leagues").select("id, short_name");
    if (leagueError) throw leagueError;
    const matched = (allLeagues ?? []).filter((l: any) => requestedLeagues.includes(l.id) || requestedLeagues.includes(l.short_name));
    const mappedIds = [...new Set(matched.map((l: any) => l.id))];
    if (mappedIds.length !== requestedLeagues.length) return json({ error: "One or more leagues were not found" }, 400, cors);

    const { data: created, error: createError } = await adminClient.auth.admin.createUser({
      email: loginId, password: generateStrongPassword(),
      email_confirm: true, user_metadata: { display_name: displayName },
    });
    if (createError || !created.user) return json({ error: "Auth user creation failed", detail: createError?.message ?? "Unknown error" }, 400, cors);
    createdUserId = created.user.id;

    const role = primaryRole(roles);
    const { error: profileError } = await adminClient.from("profiles").insert({
      id: createdUserId, display_name: displayName, role, roles, is_active: true,
    });
    if (profileError) throw new Error("Profile creation failed: " + profileError.message);

    if (mappedIds.length) {
      const { error } = await adminClient.from("league_admin_assignments").insert(
        mappedIds.map((league_id: string) => ({ user_id: createdUserId, league_id }))
      );
      if (error) throw new Error("League assignment failed: " + error.message);
    }

    const { data: linkData, error: linkError } = await adminClient.auth.admin.generateLink({
      type: "recovery",
      email: loginId,
    });
    const emailOtp = linkData?.properties?.email_otp;
    const hashedToken = linkData?.properties?.hashed_token;
    let setupCode: string | null = null;
    let setupCodeType: "otp" | "token_hash" | null = null;

    if (linkError) {
      throw new Error("Setup credential generation failed: " + linkError.message);
    }

    // Supabase Auth allows projects to configure an OTP length other than six digits.
    // Prefer the raw OTP when it is a supported numeric code; otherwise use the
    // recovery token hash and verify it with verifyOtp({ token_hash, type: "recovery" }).
    if (typeof emailOtp === "string" && /^\d{6,12}$/.test(emailOtp)) {
      setupCode = emailOtp;
      setupCodeType = "otp";
    } else if (typeof hashedToken === "string" && /^[a-f0-9]{32,128}$/i.test(hashedToken)) {
      setupCode = hashedToken;
      setupCodeType = "token_hash";
    } else {
      throw new Error("Setup credential generation failed: no usable recovery OTP or token hash");
    }

    const { error: auditError } = await adminClient.from("admin_audit_logs").insert({
      actor_user_id: userData.user.id, target_user_id: createdUserId, action: "user_created",
      details: { target_display_name: displayName, target_role: role, target_roles: roles, league_ids: mappedIds },
    });
    if (auditError) {
      console.error("Audit log error:", auditError);
      throw new Error("Audit log creation failed");
    }

    return json({ success: true, login_id: loginId, display_name: displayName, role, roles, league_ids: mappedIds, setup_code: setupCode, setup_code_type: setupCodeType }, 200, cors);
  } catch (error) {
    let cleanupFailed = false;
    if (createdUserId && adminClient) {
      const assignmentCleanup = await adminClient.from("league_admin_assignments").delete().eq("user_id", createdUserId);
      if (assignmentCleanup.error) cleanupFailed = true;
      const profileCleanup = await adminClient.from("profiles").delete().eq("id", createdUserId);
      if (profileCleanup.error) cleanupFailed = true;
      const authCleanup = await adminClient.auth.admin.deleteUser(createdUserId);
      if (authCleanup.error) cleanupFailed = true;
    }
    console.error("admin-create-user error:", error, { cleanupFailed });
    return json({
      error: cleanupFailed
        ? "管理者作成に失敗し、自動取消も一部失敗しました。SUPER ADMINによる確認が必要です。"
        : "管理者作成に失敗しました。作成処理は取り消されました。",
    }, 500, cors);
  }
});