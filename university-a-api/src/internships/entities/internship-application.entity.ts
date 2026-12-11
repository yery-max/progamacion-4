import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { StudentEntity } from '../../students/entities/student.entity';
import {
  InternshipApplication,
  InternshipModality,
  InternshipStatus,
} from '../internship-application';

export const ACTIVE_INTERNSHIP_INDEX = 'uq_internship_open_matricula';

@Entity('internship_applications')
@Index(ACTIVE_INTERNSHIP_INDEX, ['matricula'], {
  unique: true,
  where: `"estado" IN ('PENDIENTE', 'APROBADA')`,
})
export class InternshipApplicationEntity implements InternshipApplication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 30 })
  matricula: string;

  @ManyToOne(() => StudentEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'matricula', referencedColumnName: 'matricula' })
  estudiante: StudentEntity;

  @Column({ type: 'text' })
  empresa: string;

  @Column({ type: 'text' })
  area: string;

  @Column({ type: 'integer' })
  horas: number;

  @Column({ type: 'enum', enum: InternshipModality })
  modalidad: InternshipModality;

  @Column({
    type: 'enum',
    enum: InternshipStatus,
    default: InternshipStatus.PENDIENTE,
  })
  estado: InternshipStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  fechaSolicitud: Date;
}
