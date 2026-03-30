import { IsEmail, IsString, Length } from 'class-validator';

export class ActivatePromoCodeDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(1, 50)
  code!: string;
}

