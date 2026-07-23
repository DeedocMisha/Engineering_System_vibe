import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsObject, IsString, IsUUID } from 'class-validator';

export class DocumentChunkDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  document_id: string;

  @ApiProperty({ type: 'integer', format: 'int32', readOnly: true })
  @IsInt()
  chunk_index: number;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  content: string;

  @ApiProperty({ type: 'integer', format: 'int32', readOnly: true })
  @IsInt()
  token_count: number;

  @ApiPropertyOptional({ type: 'string', nullable: true, readOnly: true })
  @IsString()
  embedding_id: string | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true })
  @IsObject()
  metadata: Record<string, unknown> | null;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;
}
