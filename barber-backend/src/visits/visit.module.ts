import { Module } from '@nestjs/common';
import { VisitService } from './visit.service';
import { VisitController } from './visit.controller';
import { PrismaService } from 'prisma/prisma.service';
import { BarberAuthModule } from 'src/barber-auth/barber-auth.module';

@Module({
  imports: [BarberAuthModule],
  providers: [VisitService, PrismaService],
  controllers: [VisitController],
})
export class VisitModule {}
