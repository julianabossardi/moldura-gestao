/**
 * leva a identidade visual de um projeto (repositório "<marca>-idvisual") para o tema do projeto no app.
 *
 *   npm run idvisual:aplicar -- --slug folga --repo ../folga-idvisual            (padrão: só mostra, não grava)
 *   npm run idvisual:aplicar -- --slug folga --repo ../folga-idvisual --gravar
 *
 * lê marca.json (mapa_biblioteca: fundo, texto e destaque são nomes de token) e ds/tokens.json (o valor de cada token e a
 * fonte de texto) e grava em projetos.tema: cor_fundo, cor_texto, cor_destaque, cor_marca (a "acao": preenche o botão principal),
 * cor_sobre_marca, fonte e logo (ds/assets/logos/<prefixo>-logo-azul-noite.svg, copiado para public/marcas/). o ícone do tema não muda.
 * contra um banco que não é o local, só grava com --confirmo-banco-remoto.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { supabaseAdmin } from "../lib/supabase/admin";
import type { Tema } from "../lib/tema";

const arg = (nome: string) => { const i = process.argv.indexOf(`--${nome}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const tem = (nome: string) => process.argv.includes(`--${nome}`);

async function main() {
  const slug = arg("slug");
  const repo = arg("repo");
  if (!slug || !repo) throw new Error('uso: --slug folga --repo ../folga-idvisual [--gravar]');
  const marca = JSON.parse(readFileSync(join(repo, "marca.json"), "utf8")) as { nome: string; prefixo: string; mapa_biblioteca: Record<string, string> };
  const tokens = JSON.parse(readFileSync(join(repo, "ds/tokens.json"), "utf8")) as { color: { tokens: { name: string; value: string }[] }; type: { families: { texto: string } } };
  const cor = (papel: string) => {
    const nome = marca.mapa_biblioteca[papel];
    const t = tokens.color.tokens.find((x) => x.name === nome);
    if (!t) throw new Error(`o token "${nome}" (${papel}) não está em ds/tokens.json`);
    return t.value;
  };
  const fonte = tokens.type.families.texto.split(",")[0].replace(/['"]/g, "").trim();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const local = /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])[:/]/.test(url);
  const gravar = tem("gravar");
  console.log(`banco: ${new URL(url).host} (${local ? "local" : "REMOTO"})   modo: ${gravar ? "GRAVAR" : "simular (nada é gravado)"}`);
  if (gravar && !local && !tem("confirmo-banco-remoto")) throw new Error("banco remoto: confirme com --confirmo-banco-remoto");

  const admin = supabaseAdmin();
  const { data: p, error } = await admin.from("projetos").select("id, tema").eq("slug", slug).single();
  if (error || !p) throw new Error(`projeto "${slug}" não existe`);
  const antes = p.tema as Tema;
  const origemLogo = join(repo, "ds/assets/logos", `${marca.prefixo}-logo-azul-noite.svg`);
  const logo = existsSync(origemLogo) ? `/marcas/${slug}-logo.svg` : undefined;
  const depois: Tema = { ...antes, cor_fundo: cor("fundo"), cor_texto: cor("texto"), cor_destaque: cor("destaque"), cor_marca: cor("acao"), cor_sobre_marca: cor("sobre-acao"), fonte, ...(logo && { logo }) };
  for (const k of ["cor_fundo", "cor_texto", "cor_destaque", "cor_marca", "cor_sobre_marca", "fonte", "logo"] as const) console.log(`${k.padEnd(13)} ${antes[k] ?? "·"}  →  ${depois[k]}`);
  if (!gravar) return console.log("simulação: nada foi gravado. para gravar, repita com --gravar.");
  if (logo) { mkdirSync("public/marcas", { recursive: true }); copyFileSync(origemLogo, `public${logo}`); }
  const { error: e } = await admin.from("projetos").update({ tema: depois }).eq("id", p.id);
  if (e) throw new Error(e.message);
  console.log("gravado.");
}

main().catch((e) => { console.error(e.message ?? e); process.exit(1); });
