import { Controller, Get, Post, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { ReadingListService } from './reading-list.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('reading-list')
@UseGuards(JwtAuthGuard)
export class ReadingListController {
  constructor(private readonly service: ReadingListService) {}

  @Get()
  getList(@Req() req: any) {
    // Check all possible ID locations
    const userId = req.user.id || req.user.sub || req.user.userId; 
    return this.service.getUserList(userId);
  }

  @Post()
  addBook(@Body() body: { bookId: number }, @Req() req: any) {
    // DEBUG: Let's see exactly what the JWT sent us!
    console.log('🔍 JWT USER PAYLOAD:', req.user); 
    
    const userId = req.user.id || req.user.sub || req.user.userId;
    return this.service.addBook(userId, body.bookId);
  }

  @Delete(':bookId')
  removeBook(@Param('bookId') bookId: string, @Req() req: any) {
    const userId = req.user.id || req.user.sub || req.user.userId;
    return this.service.removeBook(userId, Number(bookId));
  }
}