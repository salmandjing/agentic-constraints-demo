export interface ChatMessage {
  role: 'customer' | 'agent';
  text: string;
  drift?: boolean;
  driftReason?: string;
  blocked?: boolean;
  blockedConstraint?: string;
}

export interface PromptWeights {
  policyRules: number;
  escalationSteps: number;
  refundLimits: number;
  greetingStyle: number;
}

export type ConstraintState = 'inactive' | 'active' | 'blocking';

export interface ConversationStep {
  instructionMessages: ChatMessage[];
  constraintMessages: ChatMessage[];
  promptWeights: PromptWeights;
  constraintStates: Record<string, ConstraintState>;
  concept: string;
}

export interface Constraint {
  id: string;
  label: string;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  constraints: Constraint[];
  steps: ConversationStep[];
}
