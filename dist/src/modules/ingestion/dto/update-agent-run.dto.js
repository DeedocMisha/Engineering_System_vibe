"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAgentRunDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_agent_run_dto_1 = require("./create-agent-run.dto");
class UpdateAgentRunDto extends (0, swagger_1.PartialType)(create_agent_run_dto_1.CreateAgentRunDto) {
}
exports.UpdateAgentRunDto = UpdateAgentRunDto;
//# sourceMappingURL=update-agent-run.dto.js.map