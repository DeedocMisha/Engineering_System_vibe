import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString, IsUUID } from 'class-validator';

export class DocumentDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  source: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  title: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  content_hash: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  updated_at: string;
}
