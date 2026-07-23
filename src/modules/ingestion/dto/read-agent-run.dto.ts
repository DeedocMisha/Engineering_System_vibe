import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsObject, IsString, IsUUID } from 'class-validator';

export class AgentRunDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  status: string;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true })
  @IsObject()
  plan: Record<string, unknown> | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true })
  @IsObject()
  result: Record<string, unknown> | null;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;
}
