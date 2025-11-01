import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers() {
    return this.userService.getAllUsers();
  }
}
