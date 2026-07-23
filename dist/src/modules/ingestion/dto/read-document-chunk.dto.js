"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentChunkDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class DocumentChunkDto {
    id;
    document_id;
    chunk_index;
    content;
    token_count;
    embedding_id;
    metadata;
    created_at;
}
exports.DocumentChunkDto = DocumentChunkDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], DocumentChunkDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DocumentChunkDto.prototype, "document_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'integer', format: 'int32', readOnly: true }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], DocumentChunkDto.prototype, "chunk_index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DocumentChunkDto.prototype, "content", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'integer', format: 'int32', readOnly: true }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], DocumentChunkDto.prototype, "token_count", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'string', nullable: true, readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], DocumentChunkDto.prototype, "embedding_id", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', format: 'object', additionalProperties: true, nullable: true, readOnly: true }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], DocumentChunkDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', format: 'date-time', readOnly: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], DocumentChunkDto.prototype, "created_at", void 0);
//# sourceMappingURL=read-document-chunk.dto.js.map