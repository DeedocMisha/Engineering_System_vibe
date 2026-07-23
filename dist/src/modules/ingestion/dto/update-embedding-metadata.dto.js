"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmbeddingMetadataDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_embedding_metadata_dto_1 = require("./create-embedding-metadata.dto");
class UpdateEmbeddingMetadataDto extends (0, swagger_1.PartialType)(create_embedding_metadata_dto_1.CreateEmbeddingMetadataDto) {
}
exports.UpdateEmbeddingMetadataDto = UpdateEmbeddingMetadataDto;
//# sourceMappingURL=update-embedding-metadata.dto.js.map