import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PromoService } from './promo.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-code.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@Controller('promo')
export class PromoController {
  constructor(private readonly promoService: PromoService) {}

  @Post()
  async create(@Body() dto: CreatePromoCodeDto) {
    return await this.promoService.create(dto);
  }

  @Get()
  async list(@Query() query: PaginationQueryDto) {
    return this.promoService.list(query);
  }

  @Get('/:id')
  async getById(@Param('id') id: string) {
    return this.promoService.getById(id);
  }

  @Patch('/:id')
  async update(@Param('id') id: string, @Body() dto: UpdatePromoCodeDto) {
    return this.promoService.update(id, dto);
  }

  @Delete('/:id')
  async remove(@Param('id') id: string) {
    return this.promoService.remove(id);
  }
}
