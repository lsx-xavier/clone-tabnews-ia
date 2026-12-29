import { describe, expect, it, vi } from "vitest";
import { TEST_BASE_URL } from "../../test/base-url";

vi.mock("../../test/base-url", () => ({
  TEST_BASE_URL: "http://127.0.0.1:4173",
}));

describe("home", () => {
  it('should return 200 and show "Em construção"', async () => {
    const response = await fetch(`${TEST_BASE_URL}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Em construção");
  });
});

describe("unknown address", () => {
  it("should return 404", async () => {
    const response = await fetch(`${TEST_BASE_URL}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
