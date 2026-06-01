import {
  Controller,
  Get,
  Param,
  Patch,
  Body,
  UseGuards,
  Post,
} from '@nestjs/common';
import { ClientService } from './client.service';
import { BarberGuard } from 'src/barber-auth/barber-guard';

@Controller('/client')
export class ClientController {
  constructor(private readonly service: ClientService) {}

  @Get(':qrCode/public')
  getPublicPoints(@Param('qrCode') qrCode: string) {
    return this.service.findPointsOnly(qrCode);
  }

  @Get(':qrCode')
  @UseGuards(BarberGuard)
  getByQrCode(@Param('qrCode') qrCode: string) {
    return this.service.findByQrCode(qrCode);
  }

  @Patch(':qrCode/points')
  @UseGuards(BarberGuard)
  updatePoints(
    @Param('qrCode') qrCode: string,
    @Body('points') points: number,
  ) {
    return this.service.updateClientPoints(qrCode, points);
  }

  @Post(':qrCode/redeem')
  @UseGuards(BarberGuard)
  redeemBonus(
    @Param('qrCode') qrCode: string,
    @Body('pointsRequired') pointsRequired: number,
  ) {
    return this.service.redeemBonus(qrCode, pointsRequired);
  }
}
