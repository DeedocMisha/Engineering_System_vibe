import { PartialType } from '@nestjs/swagger';
import { CreateRagQueryDto } from './create-rag-query.dto';

export class UpdateRagQueryDto extends PartialType(CreateRagQueryDto) {}
