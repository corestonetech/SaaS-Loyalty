import { supabaseServer } from "@loyalty/supabase/server";

const BUCKETS = {
  LOGOS: "store-logos",
  QR_CODES: "qr-codes",
} as const;

/**
 * Sube el logo de una tienda a Supabase Storage.
 * Reemplaza el logo anterior si ya existe.
 * Devuelve la URL pública del archivo subido.
 */
export async function uploadStoreLogo(storeId: string, file: Buffer, mimeType: string): Promise<string> {
  const ext = mimeType === "image/png" ? "png" : "jpg";
  const path = `${storeId}/logo.${ext}`;

  const { error } = await supabaseServer.storage
    .from(BUCKETS.LOGOS)
    .upload(path, file, {
      contentType: mimeType,
      upsert: true, // sobreescribe si ya existe
    });

  if (error) throw new Error(`Error subiendo logo: ${error.message}`);

  const { data } = supabaseServer.storage.from(BUCKETS.LOGOS).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Sube el QR code de una tienda a Supabase Storage.
 * Devuelve la URL pública del QR.
 */
export async function uploadStoreQR(storeId: string, qrBuffer: Buffer): Promise<string> {
  const path = `${storeId}/qr.png`;

  const { error } = await supabaseServer.storage
    .from(BUCKETS.QR_CODES)
    .upload(path, qrBuffer, {
      contentType: "image/png",
      upsert: true,
    });

  if (error) throw new Error(`Error subiendo QR: ${error.message}`);

  const { data } = supabaseServer.storage.from(BUCKETS.QR_CODES).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Elimina el logo de una tienda del Storage.
 */
export async function deleteStoreLogo(storeId: string): Promise<void> {
  const paths = [`${storeId}/logo.png`, `${storeId}/logo.jpg`];
  await supabaseServer.storage.from(BUCKETS.LOGOS).remove(paths);
}

/**
 * Genera una URL firmada (temporal) para descarga privada.
 * Útil si algún bucket es privado en el futuro.
 */
export async function getSignedUrl(bucket: string, path: string, expiresInSeconds = 3600): Promise<string> {
  const { data, error } = await supabaseServer.storage
    .from(bucket)
    .createSignedUrl(path, expiresInSeconds);

  if (error || !data) throw new Error(`Error generando URL firmada: ${error?.message}`);
  return data.signedUrl;
}
