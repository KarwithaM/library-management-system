import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async createRequest(userId: number, bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) throw new NotFoundException('Book not found');

    return this.prisma.borrowRequest.create({
      data: { userId, bookId, bookTitle: book.title, bookAuthor: book.author },
    });
  }

  async updateStatus(requestId: number, newStatus: string) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id: requestId } });
    if (!request) throw new NotFoundException('Borrow request not found');

    let updateData: any = { status: newStatus };

    if (newStatus === 'RETURNED') {
      let fine = 0;
      if (request.dueDate) {
        fine = calculateFine(request.dueDate, new Date());
      }
      updateData.fineAmount = fine;
      updateData.returnDate = new Date();
      
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    } else if (newStatus === 'APPROVED') {
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    }

    return this.prisma.borrowRequest.update({ where: { id: requestId }, data: updateData });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: true, book: true },
      orderBy: { requestDate: 'desc' },
    });
  }
}