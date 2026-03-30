import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from 'src/configuration/configuration';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PromoModule } from './promo/promo.module';
import { UserModule } from './user/user.module';
import { PromoActivationModule } from './promo-activation/promo-activation.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    PrismaModule,
    PromoModule,
    UserModule,
    PromoActivationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
