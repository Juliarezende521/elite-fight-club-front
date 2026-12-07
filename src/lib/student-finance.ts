import { api, http } from "@/lib/api";

export type StatusFatura = "PENDENTE" | "PARCIALMENTE_PAGA" | "VENCIDA" | "PAGA" | "CANCELADA";

export interface StudentInvoice {
  id: number;
  alunoId?: number;
  alunoNome?: string;
  mesReferencia: string;
  dataVencimento: string;
  valor: number | string;
  status: StatusFatura | string;
  criadoEm?: string;
  atualizadoEm?: string;
}

export interface StudentPaymentPreference {
  id: number;
  alunoId: number;
  alunoNome: string;
  formaPreferida: string;
  statusAutorizacao: string;
  pagamentoAutomaticoAtivo: boolean;
  provedor?: string | null;
  descricaoMascarada?: string | null;
  ativa: boolean;
  criadaEm?: string;
  atualizadaEm?: string;
}

// O backend identifica o aluno pelo token; o front não envia id de aluno (card S2).
export async function fetchStudentInvoices() {
  return http.get<StudentInvoice[]>("/api/alunos/me/faturas");
}

export async function fetchStudentPaymentPreference() {
  const response = await api.get<StudentPaymentPreference | "">(
    "/api/alunos/me/preferencia-pagamento",
  );
  return response.status === 204 || !response.data ? null : response.data;
}
