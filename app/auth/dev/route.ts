import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

// entrada direta, SÓ no computador de quem desenvolve: sem link por e-mail.
// só existe com `npm run dev` (NODE_ENV=development) e em localhost; em produção responde 404, sem tocar no banco.
const liberado = (req: Request) => process.env.NODE_ENV === "development" && ["localhost", "127.0.0.1"].includes(new URL(req.url).hostname);

// sem parâmetro: a lista de sócias para a tela de login; com ?pessoa=<id>: gera o link e entra
export async function GET(req: Request) {
  if (!liberado(req)) return new NextResponse(null, { status: 404 });
  const url = new URL(req.url);
  const admin = supabaseAdmin();
  const id = url.searchParams.get("pessoa");
  if (!id) {
    const { data } = await admin.from("pessoas").select("id, nome").eq("papel", "socia").eq("ativa", true).order("nome");
    return NextResponse.json(data ?? []);
  }
  const { data: u } = await admin.auth.admin.getUserById(id);
  if (!u.user?.email) return NextResponse.redirect(new URL("/login?erro=link", url.origin));
  const { data, error } = await admin.auth.admin.generateLink({ type: "magiclink", email: u.user.email });
  if (error || !data.properties?.hashed_token) return NextResponse.redirect(new URL("/login?erro=link", url.origin));
  return NextResponse.redirect(new URL(`/auth/confirmar?token_hash=${data.properties.hashed_token}`, url.origin));
}
