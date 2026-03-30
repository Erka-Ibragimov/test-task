import { Body, Controller, Post } from '@nestjs/common';
import { PromoActivationService } from './promo-activation.service';
import { ActivatePromoCodeDto } from './dto/activate-promo-code.dto';

@Controller('promo-activation')
export class PromoActivationController {
  constructor(
    private readonly promoActivationService: PromoActivationService,
  ) {}

  @Post('activate')
  async activate(@Body() dto: ActivatePromoCodeDto) {
    return this.promoActivationService.activate(dto);
  }
}
