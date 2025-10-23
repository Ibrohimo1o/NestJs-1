import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, userDocument } from './user.model';
import { Model } from 'mongoose';
import { UserDto } from './dto/userDto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<userDocument>) {}

  // 1 - CreateUser
  async createUser(userDto: UserDto) {
    return this.userModel.create(userDto);
  }

  // 2- GetUsers
  async getUsers() {
    return this.userModel.find({});
  }

  // 3 - GetUserById
  async getUserById(id: string) {
    return this.userModel.findById(id);
  }

  // 4 - UpdateUser
  async updateUser(id: string, userDto: UserDto) {
    return this.userModel.findByIdAndUpdate(id, userDto, { new: true });
  }

  // 5 - DeleteUser
  async deleteUser(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
