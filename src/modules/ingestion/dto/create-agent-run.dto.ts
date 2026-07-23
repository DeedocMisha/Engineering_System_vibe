import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsObject, IsString } from 'class-validator';

export class CreateAgentRunDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  status: string;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true })
  @IsObject()
  plan: Record<string, unknown> | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true })
  @IsObject()
  result: Record<string, unknown> | null;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
