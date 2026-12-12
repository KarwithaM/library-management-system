import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: { spaceId: number; date: string; startTime: string; endTime: string }) {
    const spaceId = Number(dto.spaceId);
    const dateObj = new Date(dto.date);
    const [startH, startM] = dto.startTime.split(':');
    const [endH, endM] = dto.endTime.split(':');

    const startDateTime = new Date(dateObj);
    startDateTime.setHours(parseInt(startH), parseInt(startM));
    const endDateTime = new Date(dateObj);
    endDateTime.setHours(parseInt(endH), parseInt(endM));

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId,
        date: dateObj,
        status: { not: 'CANCELLED' },
        startTime: { lt: endDateTime },
        endTime: { gt: startDateTime },
      },
    });

    if (conflict) {
      throw new ConflictException('This space is already booked for that time');
    }

    return this.prisma.booking.create({
      data: { userId, spaceId, date: dateObj, startTime: startDateTime, endTime: endDateTime, status: 'PENDING' },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, space: true },
      orderBy: { date: 'desc' },
    });
  }
}