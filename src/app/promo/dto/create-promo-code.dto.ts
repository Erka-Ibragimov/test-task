import { Type } from 'class-transformer';
import { IsDate, IsInt, IsString, Length, Max, Min } from 'class-validator';

export class CreatePromoCodeDto {
  @IsString()
  @Length(1, 50)
  code!: string;

  @IsInt()
  @Min(1)
  @Max(100)
  discountPercent!: number;

  @IsInt()
  @Min(1)
  @Max(1000000)
  activationLimit!: number;

  @Type(() => Date)
  @IsDate()
  expiresAt!: Date;
}

