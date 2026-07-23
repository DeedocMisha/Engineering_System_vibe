import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsObject, IsString, IsUUID } from 'class-validator';

export class AgentStepDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  run_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  step_type: string;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true })
  @IsObject()
  input: Record<string, unknown> | null;

  @ApiPropertyOptional({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true })
  @IsObject()
  output: Record<string, unknown> | null;

  @ApiProperty({ type: 'integer', format: 'int32', readOnly: true })
  @IsInt()
  latency_ms: number;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;
}
