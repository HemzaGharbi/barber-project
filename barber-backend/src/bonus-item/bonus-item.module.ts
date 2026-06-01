import { Module } from '@nestjs/common';
import { BonusItemController } from './bonus-item.controller';
import { BonusItemService } from './bonus-item.service';
import { PrismaService } from 'prisma/prisma.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [BonusItemController],
  providers: [BonusItemService, PrismaService],
})
export class BonusItemModule {}
