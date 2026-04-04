import { createClient } from "@supabase/supabase-js";

// ─── Client ───────────────────────────────────────────────────────────────────

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Products ─────────────────────────────────────────────────────────────────

// TODO: fetchProducts() — remplacer le mock par un SELECT sur la table products
// export async function fetchProducts() {
//   const { data, error } = await supabase
//     .from("products")
//     .select("*")
//     .order("id");
//   if (error) throw error;
//   return data;
// }

// TODO: fetchProductBySlug(slug) — pour la fiche produit dynamique
// export async function fetchProductBySlug(slug: string) {
//   const { data, error } = await supabase
//     .from("products")
//     .select("*")
//     .eq("slug", slug)
//     .single();
//   if (error) throw error;
//   return data;
// }

// ─── Orders ───────────────────────────────────────────────────────────────────

// TODO: createOrder(cart, userId) — insérer une commande en base
// export async function createOrder(
//   items: CartItem[],
//   userId: string,
//   totalPrice: number
// ) {
//   const { data, error } = await supabase
//     .from("orders")
//     .insert({ user_id: userId, items, total_price: totalPrice, status: "pending" })
//     .select()
//     .single();
//   if (error) throw error;
//   return data;
// }

// ─── Satisfaction ─────────────────────────────────────────────────────────────

// TODO: sendSatisfactionFeedback(orderId, rating, comment)
// export async function sendSatisfactionFeedback(
//   orderId: string,
//   rating: number,
//   comment?: string
// ) {
//   const { error } = await supabase
//     .from("satisfaction_feedback")
//     .insert({ order_id: orderId, rating, comment });
//   if (error) throw error;
// }

// TODO: Envoi d'email post-achat (hors scope MVP)
// Prévoir un appel à une Edge Function Supabase ou Resend pour l'email de confirmation
// export async function sendOrderConfirmationEmail(orderId: string, email: string) {
//   // await supabase.functions.invoke("send-order-email", { body: { orderId, email } });
// }

// ─── Auth helpers ─────────────────────────────────────────────────────────────

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}
