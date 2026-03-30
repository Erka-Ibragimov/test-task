import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PromoActivationService {
  constructor(private readonly prisma: PrismaService) {}

  async activate(dto: ActivatePromoCodeDto) {
    const email = dto.email.toLowerCase().trim();
    const code = dto.code.trim().toUpperCase();
    const now = new Date();

    return this.prisma.$transaction(async (tx) => {
      const [user, promo] = await Promise.all([
        tx.user.findUnique({ where: { email } }),
        tx.promoCode.findUnique({ where: { code } }),
      ]);

      if (!user) throw new NotFoundException('User not found');
      if (!promo) throw new NotFoundException('Promo code not found');

      if (promo.expiresAt.getTime() <= now.getTime()) {
        throw new ConflictException('Promo code expired');
      }

      if (promo.currentActivations >= promo.activationLimit) {
        throw new ConflictException('Promo code activation limit exceeded');
      }

      await tx.$queryRaw`
        SELECT id FROM "PromoCode" WHERE id = ${promo.id} FOR UPDATE
      `;

      try {
        const [activation] = await Promise.all([
          tx.promoActivation.create({
            data: { promoCodeId: promo.id, userId: user.id },
          }),
          tx.promoCode.update({
            where: { id: promo.id },
            data: { currentActivations: { increment: 1 } },
          }),
        ]);

        return activation;
      } catch (e: any) {
        if (e?.code === 'P2002') {
          throw new ConflictException('Promo code already activated for this user');
        }
        throw e;
      }
    });
  }
}