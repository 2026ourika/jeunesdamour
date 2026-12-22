const encoder = new TextEncoder();
export const SESSION_COOKIE_NAME = "admin_session";
function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set");
  return secret;
}
function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
export async function signSession(username: string): Promise<string> {
  const payload = `${username}:${Date.now() + 1000 * 60 * 60 * 24};
  // صلاحية 24 ساعة
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );
  const token = `${payload}.${toHex(sig)}`;
  return btoa(token);
}
export async function verifySession(cookieValue?: string): Promise<boolean> {
  if (!cookieValue) return false;
  try {
    const decoded = atob(cookieValue);
    const lastDot = decoded.lastIndexOf(".");
    if (lastDot === -1) return false;
    const payload = decoded.slice(0, lastDot);
    const sigHex = decoded.slice(lastDot + 1);
    const [, expStr] = payload.split(":");
    if (!expStr || Date.now() > Number(expStr)) return false;
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getSecret()),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const expectedSig = toHex(
      await crypto.subtle.sign(
        "HMAC",
        key,
        encoder.encode(payload)
      )
    );
    return sigHex === expectedSig;
  } catch {
    return false;
  }
}
