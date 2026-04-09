/**
 * Edge Function: on-transaction
 *
 * Recibe un webhook del API de Express después de que una compra
 * se registra exitosamente en la base de datos.
 * Se encarga de enviar la notificación de WhatsApp al cliente,
 * desacoplando esta responsabilidad del API principal.
 *
 * Llamada desde: apps/api — controller de transacciones
 * Método: POST
 * Body: { customerPhone, customerName, storeName, points, totalPoints }
 */

import { corsHeaders } from "../_shared/cors.ts";
import { sendWhatsApp } from "../_shared/whatsapp.ts";

const EDGE_SECRET = Deno.env.get("EDGE_FUNCTION_SECRET")!;

interface TransactionPayload {
  customerPhone: string;   // formato E.164 ej: +521234567890
  customerName: string;
  storeName: string;
  points: number;          // puntos ganados en esta transacción
  totalPoints: number;     // saldo total del cliente en esa tienda
  type: "earned" | "redeemed";
  rewardDescription?: string; // solo cuando type === "redeemed"
}

Deno.serve(async (req: Request) => {
  // Preflight CORS
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Solo aceptar POST
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  // Verificar el secret para que solo el API pueda invocar esta función
  const secret = req.headers.get("x-edge-secret");
  if (secret !== EDGE_SECRET) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const payload: TransactionPayload = await req.json();
    const { customerPhone, storeName, points, totalPoints, type, rewardDescription } = payload;

    // Validar número E.164 mexicano
    if (!/^\+52\d{10}$/.test(customerPhone)) {
      return new Response(JSON.stringify({ error: "Número de teléfono inválido" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let message: string;

    if (type === "earned") {
      message =
        `¡Hola! Acabas de ganar *${points} puntos* en *${storeName}*.\n` +
        `Tu saldo actual es *${totalPoints} puntos*. ¡Sigue acumulando!`;
    } else {
      message =
        `¡Canje exitoso en *${storeName}*! 🎁\n` +
        `Obtuviste: *${rewardDescription}*.\n` +
        `Puntos restantes: *${totalPoints}*.`;
    }

    await sendWhatsApp(customerPhone, message);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error inesperado";
    console.error("[on-transaction]", message);

    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
