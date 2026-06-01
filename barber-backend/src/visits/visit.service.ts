import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateServiceDto, CreateVisitDto } from './visit.dto';

@Injectable()
export class VisitService {
  constructor(private prisma: PrismaService) {}

  async getServices() {
    return await this.prisma.barberService.findMany();
  }
  async createService(dto: CreateServiceDto) {
    return await this.prisma.barberService.create({
      data: {
        name: dto.name,
        points: dto.points,
      },
    });
  }

  async createVisit(dto: CreateVisitDto) {
    const client = await this.prisma.client.findUnique({
      where: { qrCode: dto.qrCode },
    });
    if (!client) throw new NotFoundException('Client nicht gefunden.');

    const service = await this.prisma.barberService.findUnique({
      where: { id: dto.serviceId },
    });
    if (!service) throw new NotFoundException('service nicht gefunden.');

    await this.prisma.$transaction([
      this.prisma.visit.create({
        data: {
          clientId: client.id,
          serviceId: service.id,
          earnedPoint: service.points,
        },
      }),
      this.prisma.client.update({
        where: { id: client.id },
        data: { points: { increment: service.points } },
      }),
    ]);

    return {
      message: 'Besuch erfolgreich hinzugefügt.',
      earnedPoints: service.points,
      totalPoints: client.points + service.points,
      service: service.name,
      clientName: client.name,
    };
  }
}
