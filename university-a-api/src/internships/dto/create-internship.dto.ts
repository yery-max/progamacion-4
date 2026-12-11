import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  InternshipModality,
  NewInternshipApplication,
} from '../internship-application';

export class CreateInternshipDto implements NewInternshipApplication {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'La matrícula debe ser una cadena.' })
  @IsNotEmpty({ message: 'La matrícula es obligatoria.' })
  @MaxLength(30, { message: 'La matrícula admite hasta 30 caracteres.' })
  matricula: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'La empresa debe ser una cadena.' })
  @IsNotEmpty({ message: 'La empresa es obligatoria.' })
  empresa: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'El área debe ser una cadena.' })
  @IsNotEmpty({ message: 'El área es obligatoria.' })
  area: string;

  @IsInt({ message: 'Las horas deben ser un número entero.' })
  @Min(120, { message: 'La duración mínima es de 120 horas.' })
  @Max(480, { message: 'La duración máxima es de 480 horas.' })
  horas: number;

  @IsEnum(InternshipModality, {
    message: 'La modalidad debe ser PRESENCIAL, REMOTA o HIBRIDA.',
  })
  modalidad: InternshipModality;
}
