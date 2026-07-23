import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ type: 'string' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ type: 'string', nullable: true })
  @IsString()
  name: string | null;

  @ApiProperty({ type: 'string' })
  @IsString()
  role: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  password: string;

  @ApiProperty({ type: 'boolean' })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({ type: 'string', format: 'date-time' })
  @IsDateString()
  created_at: string;
}
