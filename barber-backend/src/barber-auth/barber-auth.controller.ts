import { Body, Controller, Post } from '@nestjs/common';
import { BarberAuthService } from './barber-auth.service';
import { BarberRegisterDto, BarberLoginDto } from './barber-auth.dto';

@Controller('/barber-auth')
export class BarberAuthController {
  constructor(private readonly service: BarberAuthService) {}

  @Post('/register')
  register(@Body() dto: BarberRegisterDto) {
    return this.service.register(dto);
  }

  @Post('/login')
  login(@Body() dto: BarberLoginDto) {
    return this.service.login(dto);
  }
}
