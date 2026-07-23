import { PartialType } from '@nestjs/swagger';
import { CreateEmbeddingMetadataDto } from './create-embedding-metadata.dto';

export class UpdateEmbeddingMetadataDto extends PartialType(CreateEmbeddingMetadataDto) {}
