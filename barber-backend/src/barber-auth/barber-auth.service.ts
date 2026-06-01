import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'prisma/prisma.service';
import { BarberRegisterDto, BarberLoginDto } from './barber-auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class BarberAuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(dto: BarberRegisterDto) {
    const existing = await this.prisma.barber.findUnique({
      where: { username: dto.username },
    });

    if (existing)
      throw new ConflictException('Der Benutzername existiert bereits.');

    const hashed = await bcrypt.hash(dto.password, 10);

    const barber = await this.prisma.barber.create({
      data: {
        username: dto.username,
        password: hashed,
      },
    });

    return { id: barber.id, username: barber.username };
  }

  async login(dto: BarberLoginDto) {
    const barber = await this.prisma.barber.findUnique({
      where: { username: dto.username },
    });

    if (!barber) throw new UnauthorizedException('Falsche Daten');

    const isMatch = await bcrypt.compare(dto.password, barber.password);
    if (!isMatch) throw new UnauthorizedException('Falsche Daten');

    const token = await this.jwt.signAsync({
      sub: barber.id,
      username: barber.username,
      role: 'barber',
    });

    return {
      accessToken: token,
      barber: { id: barber.id, username: barber.username },
    };
  }
}
