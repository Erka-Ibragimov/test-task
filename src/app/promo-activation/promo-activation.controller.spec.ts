import { Test, TestingModule } from '@nestjs/testing';
import { PromoActivationController } from './promo-activation.controller';
import { PromoActivationService } from './promo-activation.service';

describe('PromoActivationController', () => {
  let controller: PromoActivationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PromoActivationController],
      providers: [
        {
          provide: PromoActivationService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<PromoActivationController>(PromoActivationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
