import { Test, TestingModule } from '@nestjs/testing';
import { ReadingListController } from './reading-list.controller';
import { ReadingListService } from './reading-list.service';

describe('ReadingListController', () => {
  let controller: ReadingListController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReadingListController],
      providers: [ReadingListService],
    }).compile();

    controller = module.get<ReadingListController>(ReadingListController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
