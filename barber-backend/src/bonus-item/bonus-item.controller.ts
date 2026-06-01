import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BonusItemService } from './bonus-item.service';
import { RedeemDirectDto } from './bonus-item.dto';
import { BarberGuard } from 'src/barber-auth/barber-guard';

@Controller('/bonus-items')
export class BonusItemController {
  constructor(private readonly service: BonusItemService) {}

  @Post('redeem-direct')
  @UseGuards(BarberGuard)
  redeemDirect(@Body() dto: RedeemDirectDto) {
    return this.service.redeemDirect(dto);
  }
}
