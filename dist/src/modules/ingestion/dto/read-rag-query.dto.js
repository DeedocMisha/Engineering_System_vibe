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
exports.RagQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class RagQueryDto {
    id;
    user_id;
    query;
    query_hash;
    embedding_cached;
    created_at;
}
exports.RagQueryDto = RagQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RagQueryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RagQueryDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RagQueryDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RagQueryDto.prototype, "query_hash", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'boolean', readOnly: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RagQueryDto.prototype, "embedding_cached", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', format: 'date-time', readOnly: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], RagQueryDto.prototype, "created_at", void 0);
//# sourceMappingURL=read-rag-query.dto.js.map