import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsString } from 'class-validator';

export class CreateRagQueryDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  query: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  query_hash: string;

  @ApiProperty({ type: 'boolean' })
  @IsBoolean()
  embedding_cached: boolean;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
