import { beforeEach, expect, it, vi } from "vitest";

const httpGet = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api", () => ({ http: { get: httpGet }, api: { get: vi.fn() } }));

import { fetchStudentInvoices } from "./student-finance";

beforeEach(() => {
  httpGet.mockReset();
  httpGet.mockResolvedValue([]);
});

it("busca as faturas do aluno autenticado sem enviar id de aluno", async () => {
  await fetchStudentInvoices();
  expect(httpGet).toHaveBeenCalledTimes(1);
  expect(httpGet).toHaveBeenCalledWith("/api/alunos/me/faturas");
});
