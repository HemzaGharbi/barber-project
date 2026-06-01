import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'prisma/prisma.service';
import { RegisterDto } from './auth.dto/auth.dto.register';
import { LoginDto } from './auth.dto/auth.dto.login';
import { toProfileResponseDto } from './auth.dto/auth.mapper.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.client.findUnique({
      where: { qrCode: dto.qrCode },
    });

    if (existing) {
      throw new ConflictException('Dieser QR-Code ist bereits registriert.');
    }

    const client = await this.prisma.client.create({
      data: {
        qrCode: dto.qrCode,
        name: dto.name ?? null,
      },
    });

    return toProfileResponseDto(client);
  }

  async login(dto: LoginDto) {
    const client = await this.prisma.client.findUnique({
      where: { qrCode: dto.qrCode },
    });

    if (!client) {
      throw new UnauthorizedException(
        'Ungültiger oder nicht registrierter QR-Code.',
      );
    }

    const token = await this.jwt.signAsync({
      sub: client.id,
      qrCode: client.qrCode,
    });

    return {
      accessToken: token,
      client: toProfileResponseDto(client),
      redirectTo: '/points',
    };
  }

  logout() {
    return { message: 'Erfolgreich abgemeldet.' };
  }
}
