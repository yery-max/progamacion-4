import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { StudentsService } from '../students/students.service';
import type {
  FinalInternshipStatus,
  NewInternshipApplication,
} from './internship-application';
import {
  INTERNSHIPS_REPOSITORY,
  type InternshipsRepository,
} from './repositories/internships.repository';

@Injectable()
export class InternshipsService {
  constructor(
    private readonly students: StudentsService,
    @Inject(INTERNSHIPS_REPOSITORY)
    private readonly repository: InternshipsRepository,
  ) {}

  async create(application: NewInternshipApplication) {
    const student = await this.students.findByMatricula(application.matricula);
    if (student.estado !== 'ACTIVO') {
      throw new UnprocessableEntityException(
        'El estudiante debe estar ACTIVO.',
      );
    }
    if (student.semestre < 5) {
      throw new UnprocessableEntityException(
        'El estudiante debe cursar quinto semestre o superior.',
      );
    }
    if (student.promedio < 80) {
      throw new UnprocessableEntityException(
        'El estudiante debe tener un promedio mínimo de 80.',
      );
    }

    const created = await this.repository.create(application);
    if (!created) {
      throw new ConflictException(
        'La matrícula ya tiene una solicitud PENDIENTE o APROBADA.',
      );
    }
    return created;
  }

  findAll() {
    return this.repository.findAll();
  }

  async findById(id: number) {
    const application = await this.repository.findById(id);
    if (!application) {
      throw new NotFoundException('Solicitud de pasantía no encontrada.');
    }
    return application;
  }

  findByMatricula(matricula: string) {
    return this.repository.findByMatricula(matricula);
  }

  async updateStatus(id: number, estado: FinalInternshipStatus) {
    const updated = await this.repository.updatePendingStatus(id, estado);
    const application = await this.findById(id);
    if (!updated) {
      throw new ConflictException(
        'Solo se puede cambiar el estado de una solicitud PENDIENTE.',
      );
    }
    return application;
  }
}
