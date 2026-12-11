import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class InternshipParamsDto {
  @Type(() => Number)
  @IsInt({ message: 'El ID debe ser un número entero.' })
  @Min(1, { message: 'El ID debe ser positivo.' })
  @Max(2_147_483_647, { message: 'El ID supera el rango permitido.' })
  id: number;
}
