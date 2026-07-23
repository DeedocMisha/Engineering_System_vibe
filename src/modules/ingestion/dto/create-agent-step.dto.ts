import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsObject, IsString } from 'class-validator';

export class CreateAgentStepDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  run_id: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  step_type: string;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true })
  @IsObject()
  input: Record<string, unknown> | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true })
  @IsObject()
  output: Record<string, unknown> | null;

  @ApiProperty({ type: 'integer', format: 'int32' })
  @IsInt()
  latency_ms: number;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
