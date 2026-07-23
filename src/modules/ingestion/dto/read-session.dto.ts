import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsString, IsUUID } from 'class-validator';

export class SessionDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  user_id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  token: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  expires_at: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  started_at: string;

  @ApiPropertyOptional({ type: 'string', format: 'date-time', nullable: true, readOnly: true })
  @IsDateString()
  ended_at: string | null;
}
