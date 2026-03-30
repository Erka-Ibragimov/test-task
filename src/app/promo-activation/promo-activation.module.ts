import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PromoActivationController } from './promo-activation.controller';
import { PromoActivationService } from './promo-activation.service';

@Module({
  imports: [PrismaModule],
  controllers: [PromoActivationController],
  providers: [PromoActivationService],
})
export class PromoActivationModule {}
