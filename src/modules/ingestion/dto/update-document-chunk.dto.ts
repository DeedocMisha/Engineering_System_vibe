import { PartialType } from '@nestjs/swagger';
import { CreateDocumentChunkDto } from './create-document-chunk.dto';

export class UpdateDocumentChunkDto extends PartialType(CreateDocumentChunkDto) {}
