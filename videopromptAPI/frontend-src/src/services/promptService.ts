// Service for handling prompt-related operations
import { apiService } from './apiService';

export interface PromptRequest {
  text: string;
  type?: string;
}

export interface PromptResponse {
  id: string;
  result: string;
  createdAt: string;
}

export class PromptService {
  async generatePrompt(request: PromptRequest): Promise<PromptResponse> {
    // This is a placeholder - replace with actual API call
    return apiService.post<PromptResponse>('/prompts/generate', request);
  }

  async getPromptHistory(): Promise<PromptResponse[]> {
    // This is a placeholder - replace with actual API call
    return apiService.get<PromptResponse[]>('/prompts/history');
  }
}

export const promptService = new PromptService();