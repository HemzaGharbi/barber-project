import { Module } from '@nestjs/common';
import { BarberAuthService } from './barber-auth.service';
import { BarberAuthController } from './barber-auth.controller';
import { PrismaService } from 'prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BarberGuard } from './barber-guard';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
    }),
  ],
  providers: [BarberAuthService, BarberGuard, PrismaService],
  controllers: [BarberAuthController],
  exports: [BarberGuard, JwtModule],
})
export class BarberAuthModule {}
