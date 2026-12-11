export enum InternshipModality {
  PRESENCIAL = 'PRESENCIAL',
  REMOTA = 'REMOTA',
  HIBRIDA = 'HIBRIDA',
}

export enum InternshipStatus {
  PENDIENTE = 'PENDIENTE',
  APROBADA = 'APROBADA',
  RECHAZADA = 'RECHAZADA',
}

export type FinalInternshipStatus =
  | InternshipStatus.APROBADA
  | InternshipStatus.RECHAZADA;

export interface NewInternshipApplication {
  matricula: string;
  empresa: string;
  area: string;
  horas: number;
  modalidad: InternshipModality;
}

export interface InternshipApplication extends NewInternshipApplication {
  id: number;
  estado: InternshipStatus;
  fechaSolicitud: Date;
}
