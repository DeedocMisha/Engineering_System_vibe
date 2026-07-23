import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsEmail, IsString, IsUUID } from 'class-validator';

export class UserDto {
  @ApiProperty({ type: 'string', readOnly: true })
  @IsUUID()
  id: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ type: 'string', nullable: true, readOnly: true })
  @IsString()
  name: string | null;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  role: string;

  @ApiProperty({ type: 'string', readOnly: true })
  @IsString()
  password: string;

  @ApiProperty({ type: 'boolean', readOnly: true })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  created_at: string;

  @ApiProperty({ type: 'string', format: 'date-time', readOnly: true })
  @IsDateString()
  updated_at: string;
}
