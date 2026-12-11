import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsModule } from '../students/students.module';
import { InternshipApplicationEntity } from './entities/internship-application.entity';
import { InternshipsController } from './internships.controller';
import { InternshipsService } from './internships.service';
import { INTERNSHIPS_REPOSITORY } from './repositories/internships.repository';
import { TypeOrmInternshipsRepository } from './repositories/typeorm-internships.repository';

@Module({
  imports: [
    StudentsModule,
    TypeOrmModule.forFeature([InternshipApplicationEntity]),
  ],
  controllers: [InternshipsController],
  providers: [
    InternshipsService,
    {
      provide: INTERNSHIPS_REPOSITORY,
      useClass: TypeOrmInternshipsRepository,
    },
  ],
})
export class InternshipsModule {}
