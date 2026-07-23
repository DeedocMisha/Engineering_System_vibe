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
exports.SessionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SessionDto {
    id;
    user_id;
    token;
    expires_at;
    started_at;
    ended_at;
}
exports.SessionDto = SessionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SessionDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SessionDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', readOnly: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SessionDto.prototype, "token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', format: 'date-time', readOnly: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SessionDto.prototype, "expires_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', format: 'date-time', readOnly: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SessionDto.prototype, "started_at", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'string', format: 'date-time', nullable: true, readOnly: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], SessionDto.prototype, "ended_at", void 0);
//# sourceMappingURL=read-session.dto.js.map