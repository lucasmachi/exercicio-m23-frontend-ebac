
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import slugify from "slugify";

const artigos = JSON.parse(
  readFileSync(new URL("../data/artigos.json", import.meta.url), "utf8")
);

//valida a quantidade de artigos
test("existem artigos cadastrados", () => {
  assert.ok(artigos.length > 0);
});

//valida os campos obrigatorios
test("todos os artigos possuem os campos obrigatorios", () => {
  for (const artigo of artigos) {
    assert.ok(artigo.titulo);
    assert.ok(artigo.autor);
    assert.ok(artigo.data);
    assert.ok(artigo.dataIso);
    assert.ok(artigo.categoria);
    assert.ok(artigo.resumo);
    assert.ok(artigo.tempoLeitura > 0);
    assert.ok(Array.isArray(artigo.conteudo));
    assert.ok(artigo.conteudo.length > 0);
  }
});

//valida a unicidade dos slugs
test("todos os artigos possuem slugs unicos", () => {
  const slugs = artigos.map((artigo) =>
    slugify(artigo.titulo, {
      lower: true,
      strict: true,
      locale: "pt"
    })
  );

  assert.equal(new Set(slugs).size, slugs.length);
});

//valida o conteudo dos artigos
test("todos os artigos possuem paragrafos validos", () => {
  for (const artigo of artigos) {
    for (const paragrafo of artigo.conteudo) {
      assert.equal(typeof paragrafo, "string");
      assert.ok(paragrafo.trim().length > 0);
    }
  }
});
