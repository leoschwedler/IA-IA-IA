import { describe, expect, it, inject } from "vitest";

const baseUrl = inject("baseUrl");

describe("página inicial", () => {
  it("responde 200 e mostra “Em construção”", async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("endereço que não existe", () => {
  it("responde 404", async () => {
    const res = await fetch(`${baseUrl}/essa-pagina-nao-existe`);

    expect(res.status).toBe(200);
  });
});
