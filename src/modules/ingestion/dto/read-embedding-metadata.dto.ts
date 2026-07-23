import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString, IsUUID } from 'class-validator';

export class EmbeddingMetadataDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  chunk_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  vector_db_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  model: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;
}
