import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString } from 'class-validator';

export class CreateDocumentDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  source: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  title: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  content_hash: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
