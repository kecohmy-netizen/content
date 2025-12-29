
export enum ModelType {
  GEMINI_3_FLASH = 'gemini-3-flash-preview',
  GEMINI_3_PRO = 'gemini-3-pro-preview',
  GEMINI_2_5_FLASH = 'gemini-2.5-flash-latest',
}

export interface PromptConfig {
  temperature: number;
  topP: number;
  maxOutputTokens: number;
  model: ModelType;
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  config: PromptConfig;
  lastEdited: string;
}

export interface EvaluationResult {
  id: string;
  score: number;
  feedback: string;
  timestamp: string;
}

export interface Workspace {
  id: string;
  name: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
}
