import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString } from 'class-validator';

export class CreateEmbeddingMetadataDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  chunk_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  vector_db_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  model: string;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
