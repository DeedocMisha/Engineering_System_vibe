import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsObject, IsString } from 'class-validator';

export class CreateDocumentChunkDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  document_id: string;

  @ApiProperty({ type: 'integer', format: 'int32' })
  @IsInt()
  chunk_index: number;

  @ApiProperty({ type: 'string' })
  @IsString()
  content: string;

  @ApiProperty({ type: 'integer', format: 'int32' })
  @IsInt()
  token_count: number;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsString()
  embedding_id: string | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true })
  @IsObject()
  metadata: Record<string, unknown> | null;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
