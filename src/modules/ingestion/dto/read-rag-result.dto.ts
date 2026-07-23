import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsString, IsUUID } from 'class-validator';

export class RagResultDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  query_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  chunk_id: string;

  @ApiProperty({ type: 'number', format: 'float', readOnly: true })
  @IsNumber()
  score: number;

  @ApiPropertyOptional({ type: 'number', format: 'float', nullable: true, readOnly: true })
  @IsNumber()
  rerank_score: number | null;
}
