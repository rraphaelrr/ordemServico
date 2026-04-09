export type Status =
  | 'Aberta'
  | 'Em andamento'
  | 'Concluída'
  | 'Cancelada';

export interface Ordem {
  id: number;
  cliente: string;
  descricao: string;
  valor_estimado: number;
  status: Status;
  data_criacao: string;
}