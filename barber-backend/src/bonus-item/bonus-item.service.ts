import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { RedeemDirectDto } from './bonus-item.dto';

@Injectable()
export class BonusItemService {
  constructor(private prisma: PrismaService) {}

  async redeemDirect(dto: RedeemDirectDto) {
    const client = await this.prisma.client.findUnique({
      where: { qrCode: dto.qrCode },
    });
    if (!client) throw new NotFoundException('Kunde nicht gefunden.');

    if (client.points < dto.pointsRequired) {
      throw new BadRequestException('Nicht genug Punkte.');
    }

    await this.prisma.client.update({
      where: { id: client.id },
      data: { points: { decrement: dto.pointsRequired } },
    });

    return {
      message: 'Bonus erfolgreich eingelöst.',
      bonusTitle: dto.bonusTitle,
      pointsDeducted: dto.pointsRequired,
      remainingPoints: client.points - dto.pointsRequired,
      clientName: client.name,
    };
  }
}
