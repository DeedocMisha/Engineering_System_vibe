import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateRagResultDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  query_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  chunk_id: string;

  @ApiProperty({ type: 'number', format: 'float' })
  @IsNumber()
  score: number;

  @ApiPropertyOptional({ type: 'number', format: 'float', nullable: true })
  @IsNumber()
  rerank_score: number | null;
}
