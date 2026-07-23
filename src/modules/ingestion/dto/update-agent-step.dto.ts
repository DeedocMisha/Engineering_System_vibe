import { PartialType } from '@nestjs/swagger';
import { CreateAgentStepDto } from './create-agent-step.dto';

export class UpdateAgentStepDto extends PartialType(CreateAgentStepDto) {}
