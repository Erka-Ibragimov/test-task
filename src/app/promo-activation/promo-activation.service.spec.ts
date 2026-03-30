import { Test, TestingModule } from '@nestjs/testing';
import { PromoActivationService } from './promo-activation.service';
import { PrismaService } from 'src/prisma/prisma.service';

describe('PromoActivationService', () => {
  let service: PromoActivationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PromoActivationService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<PromoActivationService>(PromoActivationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
