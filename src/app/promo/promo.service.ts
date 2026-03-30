import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-code.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from 'src/generated/prisma/client';

@Injectable()
export class PromoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePromoCodeDto) {
    const code = dto.code.trim().toUpperCase();
    try {
      return await this.prisma.promoCode.create({
        data: {
          code,
          discountPercent: dto.discountPercent,
          activationLimit: dto.activationLimit,
          expiresAt: dto.expiresAt,
        },
      });
    } catch (e: any) {
      if (e?.code === 'P2002') {
        throw new ConflictException('Promo code already exists');
      }
      throw e;
    }
  }

  async list(query: PaginationQueryDto) {
    const { page, pageSize } = query;
    const skip = (page - 1) * pageSize;

     return await this.prisma.promoCode.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      });
  }

  async getById(id: string) {
    const promo = await this.prisma.promoCode.findUnique({
      where: { id },
    });

    if (!promo) throw new NotFoundException('Promo code not found');

    return promo;
  }

  async update(id: string, dto: UpdatePromoCodeDto) {
  const normalizedCode = dto.code ? dto.code.trim().toUpperCase() : undefined;

  const data: Prisma.PromoCodeUpdateInput = {};

  if (normalizedCode)        data.code = normalizedCode;
  if (dto.discountPercent)   data.discountPercent = dto.discountPercent;
  if (dto.activationLimit)   data.activationLimit = dto.activationLimit;
  if (dto.expiresAt)         data.expiresAt = dto.expiresAt;

  try {
    return await this.prisma.promoCode.update({
      where: { id },
      data,
    });
  } catch (e: any) {
    if (e?.code === 'P2025') throw new NotFoundException('Promo code not found');
    throw e;
  }
}

  async remove(id: string) {
    const existing = await this.prisma.promoCode.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) throw new NotFoundException('Promo code not found');

    await this.prisma.promoActivation.deleteMany({
      where: { promoCodeId: id },
    });

    return this.prisma.promoCode.delete({
      where: { id },
    });
  }
}
