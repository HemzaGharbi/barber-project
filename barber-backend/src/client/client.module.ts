import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { PrismaService } from 'prisma/prisma.service';
import { BarberAuthModule } from 'src/barber-auth/barber-auth.module';

@Module({
  imports: [BarberAuthModule],
  providers: [ClientService, PrismaService],
  controllers: [ClientController],
})
export class ClientModule {}
