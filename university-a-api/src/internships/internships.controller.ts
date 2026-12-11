import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { InternshipParamsDto } from './dto/internship-params.dto';
import { UpdateInternshipStatusDto } from './dto/update-internship-status.dto';
import { InternshipsService } from './internships.service';

@Controller('internships')
export class InternshipsController {
  constructor(private readonly internships: InternshipsService) {}

  @Post()
  create(@Body() dto: CreateInternshipDto) {
    return this.internships.create(dto);
  }

  @Get()
  findAll() {
    return this.internships.findAll();
  }

  @Get('student/:matricula')
  findByMatricula(@Param('matricula') matricula: string) {
    return this.internships.findByMatricula(matricula.trim());
  }

  @Get(':id')
  findById(@Param() params: InternshipParamsDto) {
    return this.internships.findById(params.id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param() params: InternshipParamsDto,
    @Body() dto: UpdateInternshipStatusDto,
  ) {
    return this.internships.updateStatus(params.id, dto.estado);
  }
}
