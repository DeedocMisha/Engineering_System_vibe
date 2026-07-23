import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString } from 'class-validator';

export class CreateSessionDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  token: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  expires_at: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  started_at: string;

  @ApiPropertyOptional({ type: 'string', format: 'date-time', nullable: true })
  @IsDateString()
  ended_at: string | null;
}
