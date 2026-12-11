import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import {
  ACTIVE_INTERNSHIP_INDEX,
  InternshipApplicationEntity,
} from '../entities/internship-application.entity';
import {
  FinalInternshipStatus,
  InternshipStatus,
  NewInternshipApplication,
} from '../internship-application';
import type { InternshipsRepository } from './internships.repository';

@Injectable()
export class TypeOrmInternshipsRepository implements InternshipsRepository {
  constructor(
    @InjectRepository(InternshipApplicationEntity)
    private readonly repository: Repository<InternshipApplicationEntity>,
  ) {}

  async create(application: NewInternshipApplication) {
    try {
      return await this.repository.save(
        this.repository.create({
          ...application,
          estado: InternshipStatus.PENDIENTE,
        }),
      );
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        'code' in error.driverError &&
        error.driverError.code === '23505' &&
        'constraint' in error.driverError &&
        error.driverError.constraint === ACTIVE_INTERNSHIP_INDEX
      ) {
        return null;
      }
      throw error;
    }
  }

  findAll() {
    return this.repository.find({ order: { id: 'ASC' } });
  }

  findById(id: number) {
    return this.repository.findOneBy({ id });
  }

  findByMatricula(matricula: string) {
    return this.repository.find({ where: { matricula }, order: { id: 'ASC' } });
  }

  async updatePendingStatus(id: number, estado: FinalInternshipStatus) {
    const result = await this.repository.update(
      { id, estado: InternshipStatus.PENDIENTE },
      { estado },
    );
    return result.affected === 1;
  }
}
