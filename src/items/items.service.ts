import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Item } from './schemas/item.schema';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name)
    private itemModel: Model<Item>,
  ) {}

  async createItem(userId: string, title: string) {
    try {
      return await this.itemModel.create({
        userId: new Types.ObjectId(userId),
        title: title.trim(),
      });
    } catch (error) {
      // 🔒 Handle duplicate item
      if (error.code === 11000) {
        throw new ConflictException('Item already exists');
      }
      throw error;
    }
  }

  // ✅ GET items for logged-in user
  async getUserItems(userId: string) {
    return this.itemModel
      .find({
        userId: new Types.ObjectId(userId),
      })
      .sort({ createdAt: -1 });
  }
}
