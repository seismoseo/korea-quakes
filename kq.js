// Decryption for the password-protected map (made by live/sitecrypt.py). Holds no key and no password: the keys are
// derived from the password in the browser (PBKDF2-SHA256), and kept for the session (or on the device, if asked).
window.KQ = (() => {
  const enc = new TextEncoder();
  const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const toB64 = u => btoa(String.fromCharCode(...u));
  let keys = null, readyP = null;
  async function importKeys(raw) {
    return {aes: await crypto.subtle.importKey("raw", raw.slice(0, 32), "AES-GCM", false, ["decrypt"]),
            mac: await crypto.subtle.importKey("raw", raw.slice(32, 64), {name: "HMAC", hash: "SHA-256"}, false, ["sign"])};
  }
  async function open(buf, path, k) {            // "KQ1" | 12-byte IV | AES-GCM(gzip(file)), the path as associated data
    const u = new Uint8Array(buf);
    if (u[0] !== 75 || u[1] !== 81 || u[2] !== 49) throw new Error(path + ": not an encrypted file");
    const z = await crypto.subtle.decrypt({name: "AES-GCM", iv: u.slice(3, 15), additionalData: enc.encode(path)}, k.aes, u.slice(15));
    return new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  }
  async function auth() { const r = await fetch("auth.json", {cache: "no-store"}); if (!r.ok) throw new Error("auth.json " + r.status); return r.json(); }
  async function check(k, a) { await open(fromB64(a.check), "auth-check", k); }      // throws OperationError if wrong
  function stored() { return sessionStorage.getItem("kq") || localStorage.getItem("kq"); }
  function forget() { sessionStorage.removeItem("kq"); localStorage.removeItem("kq"); }
  return {
    supported: () => !!(window.crypto && crypto.subtle && window.DecompressionStream),
    stored: () => !!stored(),
    // Keys of this session or device, if still valid (a changed password invalidates them).
    ready() {
      return readyP ||= (async () => {
        const s = stored(); if (!s) return false;
        try { const k = await importKeys(fromB64(s)); await check(k, await auth()); keys = k; return true; }
        catch (e) { if (e.name === "OperationError") forget(); return false; }
      })();
    },
    async unlock(password, keep) {
      const a = await auth();
      const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
      const raw = new Uint8Array(await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: fromB64(a.salt), iterations: a.iterations}, base, 512));
      const k = await importKeys(raw); await check(k, a);
      forget(); (keep ? localStorage : sessionStorage).setItem("kq", toB64(raw));
      keys = k; readyP = Promise.resolve(true);
    },
    async get(path, opts) {
      if (!keys && !(await this.ready())) throw new Error("locked");
      const h = new Uint8Array(await crypto.subtle.sign("HMAC", keys.mac, enc.encode(path)));
      const hex = Array.from(h, b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
      const r = await fetch(`d/${hex.slice(0, 2)}/${hex.slice(2)}`, opts);
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      return open(await r.arrayBuffer(), path, keys);
    },
    async text(path, opts) { return new TextDecoder().decode(await this.get(path, opts)); },
    async json(path, opts) { return JSON.parse(await this.text(path, opts)); },
    lock() { forget(); location.reload(); }
  };
})();
