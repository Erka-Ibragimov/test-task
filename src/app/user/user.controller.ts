import { Controller, Get, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async list(@Query() query: PaginationQueryDto) {
    return this.userService.list(query);
  }
}
