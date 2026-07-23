import { PartialType } from '@nestjs/swagger';
import { CreateAgentRunDto } from './create-agent-run.dto';

export class UpdateAgentRunDto extends PartialType(CreateAgentRunDto) {}
