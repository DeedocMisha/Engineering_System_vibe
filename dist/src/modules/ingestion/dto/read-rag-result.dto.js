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
exports.RagResultDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class RagResultDto {
    id;
    query_id;
    chunk_id;
    score;
    rerank_score;
}
exports.RagResultDto = RagResultDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RagResultDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RagResultDto.prototype, "query_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RagResultDto.prototype, "chunk_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', format: 'float', readOnly: true }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RagResultDto.prototype, "score", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'number', format: 'float', nullable: true, readOnly: true }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Object)
], RagResultDto.prototype, "rerank_score", void 0);
//# sourceMappingURL=read-rag-result.dto.js.map