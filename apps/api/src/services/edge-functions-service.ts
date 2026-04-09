/**
 * Servicio para invocar las Edge Functions de Supabase desde el API Express.
 * Mantiene el API principal desacoplado de la lógica de notificaciones.
 */

const SUPABASE_URL        = process.env.SUPABASE_URL!;
const EDGE_FUNCTION_SECRET = process.env.EDGE_FUNCTION_SECRET!;

interface TransactionNotifyParams {
  customerPhone: string;
  customerName: string;
  storeName: string;
  points: number;
  totalPoints: number;
  type: "earned" | "redeemed";
  rewardDescription?: string;
}

/**
 * Notifica al cliente por WhatsApp vía la Edge Function on-transaction.
 * Es best-effort: los errores se loguean pero no bloquean la respuesta HTTP.
 */
export async function notifyTransaction(params: TransactionNotifyParams): Promise<void> {
  const url = `${SUPABASE_URL}/functions/v1/on-transaction`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-edge-secret": EDGE_FUNCTION_SECRET,
    },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Edge Function error ${res.status}: ${body}`);
  }
}
