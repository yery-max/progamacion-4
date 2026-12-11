import type {
  FinalInternshipStatus,
  InternshipApplication,
  NewInternshipApplication,
} from '../internship-application';

export const INTERNSHIPS_REPOSITORY = Symbol('INTERNSHIPS_REPOSITORY');

export interface InternshipsRepository {
  // Devuelve null si la matrícula ya tiene una solicitud pendiente o aprobada.
  create(
    application: NewInternshipApplication,
  ): Promise<InternshipApplication | null>;
  findAll(): Promise<InternshipApplication[]>;
  findById(id: number): Promise<InternshipApplication | null>;
  findByMatricula(matricula: string): Promise<InternshipApplication[]>;
  updatePendingStatus(
    id: number,
    estado: FinalInternshipStatus,
  ): Promise<boolean>;
}
