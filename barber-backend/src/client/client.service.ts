import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  async findPointsOnly(qrCode: string) {
    const client = await this.prisma.client.findUnique({
      where: { qrCode },
      select: { id: true, points: true, qrCode: true },
    });

    if (!client) throw new NotFoundException('Client nicht gefunden.');
    return client;
  }

  async findByQrCode(qrCode: string) {
    const client = await this.prisma.client.findUnique({
      where: { qrCode },
      include: {
        visits: {
          include: { service: true },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!client) throw new NotFoundException('Client nicht gefunden.');

    return {
      id: client.id,
      name: client.name,
      qrCode: client.qrCode,
      points: client.points,
      visits: client.visits.map((v) => ({
        id: v.id,
        service: v.service.name,
        earnedPoints: v.earnedPoint,
        date: v.createdAt,
      })),
    };
  }

  async updateClientPoints(qrCode: string, points: number) {
    const client = await this.prisma.client.findUnique({ where: { qrCode } });
    if (!client) throw new NotFoundException('Client nicht gefunden.');

    return this.prisma.client.update({
      where: { qrCode },
      data: { points: points },
    });
  }

  async redeemBonus(qrCode: string, pointsRequired: number) {
    const client = await this.prisma.client.findUnique({ where: { qrCode } });
    if (!client) throw new NotFoundException('Client nicht gefunden.');

    if (client.points < pointsRequired) {
      throw new BadRequestException('Nicht genug Punkte.');
    }

    return this.prisma.client.update({
      where: { qrCode },
      data: { points: { decrement: pointsRequired } },
    });
  }
}
