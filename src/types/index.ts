export interface Transaccion {
  id: string;
  tipo: string;
  monto: number;
  fecha: string;
  destinatario?: string;
  cuenta?: string;
}

export type RootStackParamList = {
  Inicio: undefined;
  Transferencias: undefined;
  Historico: undefined;
};