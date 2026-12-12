import { IsInt, IsDateString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsDateString()
  date: string;

  @IsDateString() // Time is technically a string in ISO format or HH:MM
  startTime: string;

  @IsDateString()
  endTime: string;
}