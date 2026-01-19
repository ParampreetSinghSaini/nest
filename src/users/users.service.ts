import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async createUser(email: string, password: string) {
    return this.userModel.create({ email, password });
  }

  async updateRefreshToken(userId: string, refreshToken: string) {
    return this.userModel.findByIdAndUpdate(
      userId,
      { refreshToken },
      { new: true },
    );
  }

  // ✅ ADD THIS METHOD
  async findById(userId: string) {
    return this.userModel.findById(new Types.ObjectId(userId));
  }
}
