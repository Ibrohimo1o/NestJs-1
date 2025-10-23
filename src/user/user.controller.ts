import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/userDto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // 1 - createUser
  @HttpCode(201)
  @Post()
  @UsePipes(ValidationPipe)
  async createUser(@Body() userDto: UserDto) {
    return this.userService.createUser(userDto);
  }

  // 2 - getUsers
  @HttpCode(200)
  @Get()
  async getUsers() {
    return this.userService.getUsers();
  }

  // 3 - getUserById
  @HttpCode(200)
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.userService.getUserById(id);
  }

  // 4 - updateUser
  @HttpCode(200)
  @Put(':id')
  @UsePipes(ValidationPipe)
  async updateUser(@Param('id') id: string, @Body() userdto: UserDto) {
    return this.userService.updateUser(id, userdto);
  }

  // 5 - deleteUser
  @HttpCode(200)
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
