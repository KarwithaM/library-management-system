import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReadingListService {
  constructor(private prisma: PrismaService) {}

  // Get all books in the user's reading list
  async getUserList(userId: number) {
    const items = await this.prisma.readingList.findMany({
      where: { userId },
      include: { book: { include: { genre: true } } },
    });
    // Map it to just return the book objects to match our frontend shape
    return items.map(item => item.book);
  }

  // Add a book to the list
  async addBook(userId: number, bookId: number) {
    try {
      return await this.prisma.readingList.create({
        data: { userId, bookId },
      });
    } catch (error) {
      // If it already exists, Prisma throws a unique constraint error
      throw new ConflictException('Book already in reading list');
    }
  }

  // Remove a book from the list
  async removeBook(userId: number, bookId: number) {
    const item = await this.prisma.readingList.findUnique({
      where: { userId_bookId: { userId, bookId } },
    });
    if (!item) throw new NotFoundException('Book not in reading list');

    return this.prisma.readingList.delete({
      where: { userId_bookId: { userId, bookId } },
    });
  }
}