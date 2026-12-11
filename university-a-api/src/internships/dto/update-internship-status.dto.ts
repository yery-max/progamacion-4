import { IsIn } from 'class-validator';
import {
  type FinalInternshipStatus,
  InternshipStatus,
} from '../internship-application';

export class UpdateInternshipStatusDto {
  @IsIn([InternshipStatus.APROBADA, InternshipStatus.RECHAZADA], {
    message: 'El nuevo estado debe ser APROBADA o RECHAZADA.',
  })
  estado: FinalInternshipStatus;
}
