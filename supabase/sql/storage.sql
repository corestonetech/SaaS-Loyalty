-- ============================================================
-- Supabase Storage: Buckets y políticas RLS
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- ============================================================

-- ------------------------------------------------------------
-- 1. Crear buckets
-- ------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'store-logos',
    'store-logos',
    true,                          -- público: cualquiera puede leer la URL
    2097152,                       -- 2 MB máximo por archivo
    ARRAY['image/png', 'image/jpeg', 'image/webp']
  ),
  (
    'qr-codes',
    'qr-codes',
    true,                          -- público: los clientes escanean el QR
    512000,                        -- 500 KB máximo
    ARRAY['image/png']
  )
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- 2. Políticas RLS para store-logos
-- ------------------------------------------------------------

-- Lectura pública (cualquiera puede ver logos)
CREATE POLICY "store-logos: lectura publica"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'store-logos');

-- Solo el dueño de la tienda puede subir/actualizar su logo
-- El path debe ser: <auth_user_id>/logo.png
CREATE POLICY "store-logos: upload propio"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'store-logos'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "store-logos: update propio"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'store-logos'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "store-logos: delete propio"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'store-logos'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

-- ------------------------------------------------------------
-- 3. Políticas RLS para qr-codes
-- ------------------------------------------------------------

-- Lectura pública (los clientes escanean el QR)
CREATE POLICY "qr-codes: lectura publica"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'qr-codes');

-- Solo el sistema (service role) puede subir QR codes
-- El API genera el QR y lo sube con la service role key
-- Por eso no se necesita política de INSERT/UPDATE para usuarios normales
-- (el service role bypasea RLS automáticamente)

-- ------------------------------------------------------------
-- 4. Política RLS para auth.users → store (referencia)
-- Asegura que cada tienda solo vea su propio perfil
-- ------------------------------------------------------------

ALTER TABLE store ENABLE ROW LEVEL SECURITY;

CREATE POLICY "store: solo el dueno puede ver su tienda"
  ON store FOR SELECT
  USING (auth_user_id = auth.uid()::text);

CREATE POLICY "store: solo el dueno puede actualizar su tienda"
  ON store FOR UPDATE
  USING (auth_user_id = auth.uid()::text);
