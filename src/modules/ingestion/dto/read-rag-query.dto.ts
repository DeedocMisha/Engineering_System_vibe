import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsString, IsUUID } from 'class-validator';

export class RagQueryDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  query: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  query_hash: string;

  @ApiProperty({ type: 'boolean', readOnly: true })
  @IsBoolean()
  embedding_cached: boolean;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;
}
