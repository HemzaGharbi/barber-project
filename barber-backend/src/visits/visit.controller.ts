import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { VisitService } from './visit.service';
import { CreateVisitDto, CreateServiceDto } from './visit.dto';
import { BarberGuard } from 'src/barber-auth/barber-guard';

@Controller('/visit')
@UseGuards(BarberGuard)
export class VisitController {
  constructor(private readonly service: VisitService) {}

  @Get('/services')
  getServices() {
    return this.service.getServices();
  }
  @Post('/services')
  createService(@Body() dto: CreateServiceDto) {
    return this.service.createService(dto);
  }

  @Post()
  createVisit(@Body() dto: CreateVisitDto) {
    return this.service.createVisit(dto);
  }
}
