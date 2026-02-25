import { createCipheriv, createDecipheriv, randomBytes, createHash } from "crypto";

const ALGORITHM = "aes-256-gcm";

function getKey(): Buffer {
    const raw = process.env.ENCRYPTION_MASTER_KEY;
    if (!raw) throw new Error("ENCRYPTION_MASTER_KEY is not set");
    return Buffer.from(raw, "hex");
}

/** Encrypt a plaintext string → base64 payload (iv:authTag:ciphertext) */
export function encryptToken(plaintext: string): string {
    const key = getKey();
    const iv = randomBytes(12);
    const cipher = createCipheriv(ALGORITHM, key, iv);
    const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    const authTag = cipher.getAuthTag();
    return [iv.toString("hex"), authTag.toString("hex"), encrypted.toString("hex")].join(":");
}

/** Decrypt a base64 payload back to plaintext */
export function decryptToken(payload: string): string {
    const [ivHex, authTagHex, dataHex] = payload.split(":");
    const key = getKey();
    const decipher = createDecipheriv(ALGORITHM, key, Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(authTagHex, "hex"));
    const decrypted = Buffer.concat([
        decipher.update(Buffer.from(dataHex, "hex")),
        decipher.final(),
    ]);
    return decrypted.toString("utf8");
}

/** SHA-256 hash (for API key storage — one-way) */
export function hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}
