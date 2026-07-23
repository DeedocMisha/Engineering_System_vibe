import { PartialType } from '@nestjs/swagger';
import { CreateRagResultDto } from './create-rag-result.dto';

export class UpdateRagResultDto extends PartialType(CreateRagResultDto) {}
