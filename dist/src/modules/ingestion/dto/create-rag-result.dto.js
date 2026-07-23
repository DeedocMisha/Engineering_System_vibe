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
exports.CreateRagResultDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateRagResultDto {
    query_id;
    chunk_id;
    score;
    rerank_score;
}
exports.CreateRagResultDto = CreateRagResultDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRagResultDto.prototype, "query_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRagResultDto.prototype, "chunk_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'number', format: 'float' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateRagResultDto.prototype, "score", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'number', format: 'float', nullable: true }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Object)
], CreateRagResultDto.prototype, "rerank_score", void 0);
//# sourceMappingURL=create-rag-result.dto.js.map