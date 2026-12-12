import { Module } from '@nestjs/common';
import { BorrowRequestsController } from './borrow-requests.controller';
import { BorrowRequestsService } from './borrow-requests.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [BorrowRequestsController],
  providers: [BorrowRequestsService],
  imports: [PrismaModule],
})
export class BorrowRequestsModule {}