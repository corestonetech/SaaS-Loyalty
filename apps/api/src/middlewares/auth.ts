import { Request, Response, NextFunction } from "express";
import { verifySupabaseToken } from "@loyalty/supabase/server";

/**
 * Middleware de autenticación basado en Supabase Auth.
 * Extrae el Bearer token del header Authorization,
 * lo valida contra Supabase y adjunta el usuario a req.user.
 */
export async function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      data: null,
      error: "Unauthorized",
      message: "Token de acceso requerido",
    });
  }

  const user = await verifySupabaseToken(token);

  if (!user) {
    return res.status(401).json({
      data: null,
      error: "Invalid token",
      message: "Token inválido o expirado",
    });
  }

  req.user = user;
  next();
}

/**
 * Middleware opcional: verifica el token si existe pero no bloquea si no hay.
 * Útil para rutas públicas que se comportan diferente con usuario autenticado.
 */
export async function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (token) {
    const user = await verifySupabaseToken(token);
    if (user) req.user = user;
  }
  next();
}
