import { Controller, Post, Body, UseGuards, Req, Get } from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  // ✅ Create single item
  @UseGuards(JwtAuthGuard)
  @Post()
  async createItem(@Body() body: CreateItemDto, @Req() req: any) {
    return this.itemsService.createItem(req.user.userId, body.title);
  }

  // ✅ Get items for logged-in user
  @UseGuards(JwtAuthGuard)
  @Get()
  async getItems(@Req() req: any) {
    return this.itemsService.getUserItems(req.user.userId);
  }
}
