import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ClientModule } from './client/client.module';
import { VisitModule } from './visits/visit.module';
import { BarberAuthModule } from './barber-auth/barber-auth.module';
import { BonusItemModule } from './bonus-item/bonus-item.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    ClientModule,
    VisitModule,
    BarberAuthModule,
    BonusItemModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
