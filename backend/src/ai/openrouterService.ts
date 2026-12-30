import axios from 'axios';

interface OpenRouterConfig {
  apiKey: string;
  model: string;
  baseUrl?: string;
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
}

interface ChatCompletionResponse {
  choices: Array<{
    message: ChatMessage;
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class OpenRouterService {
  private config: OpenRouterConfig;
  private baseUrl: string;

  constructor(config?: Partial<OpenRouterConfig>) {
    this.config = {
      apiKey: process.env.OPENROUTER_API_KEY || '',
      model: process.env.OPENROUTER_MODEL || 'qwen/qwen3-coder',
      ...config
    };
    this.baseUrl = this.config.baseUrl || 'https://openrouter.ai/api/v1';
  }

  /**
   * Send a chat completion request to OpenRouter
   */
  async chatCompletion(messages: ChatMessage[], options: Partial<{ temperature: number; maxTokens: number }> = {}): Promise<string> {
    try {
      const request: ChatCompletionRequest = {
        model: this.config.model,
        messages,
        temperature: options.temperature,
        max_tokens: options.maxTokens
      };

      const response = await axios.post<ChatCompletionResponse>(
        `${this.baseUrl}/chat/completions`,
        request,
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'HTTP-Referer': 'http://localhost:5173', // Optional, for tracking
            'X-Title': 'CountWise Kwara', // Optional, for tracking
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error(
        'OpenRouter API request failed:',
        axios.isAxiosError(error) ? { code: error.code, status: error.response?.status } : 'Unexpected error'
      );
      throw new Error('Failed to get response from AI service');
    }
  }

  /**
   * Analyze population data with AI
   */
  async analyzePopulationData(data: any, query: string): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are FieldProof AI, an expert data analysis assistant for population intelligence. Analyze the provided data and answer the user\'s question accurately. Focus on identifying patterns, inconsistencies, and providing actionable insights.'
      },
      {
        role: 'user',
        content: `Here is population data: ${JSON.stringify(data)}\n\nQuestion: ${query}`
      }
    ];

    return await this.chatCompletion(messages);
  }

  /**
   * Validate dataset quality
   */
  async validateDataset(dataset: any): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are FieldProof AI, a data quality expert. Analyze the dataset for potential issues, inconsistencies, and quality problems. Provide a detailed assessment.'
      },
      {
        role: 'user',
        content: `Please validate this dataset and identify any quality issues: ${JSON.stringify(dataset)}`
      }
    ];

    return await this.chatCompletion(messages);
  }

  /**
   * Compare population sources
   */
  async compareSources(source1: any, source2: any): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are FieldProof AI, a population data comparison expert. Compare two population data sources and highlight similarities, differences, and potential issues.'
      },
      {
        role: 'user',
        content: `Compare these two population data sources:\n\nSource 1: ${JSON.stringify(source1)}\n\nSource 2: ${JSON.stringify(source2)}`
      }
    ];

    return await this.chatCompletion(messages);
  }

  /**
   * Generate explanation for data discrepancies
   */
  async explainDiscrepancy(record1: any, record2: any): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are FieldProof AI, a data analysis expert. Explain why two similar records might have different values and what this could indicate.'
      },
      {
        role: 'user',
        content: `Explain why these two records have different values:\n\nRecord 1: ${JSON.stringify(record1)}\n\nRecord 2: ${JSON.stringify(record2)}`
      }
    ];

    return await this.chatCompletion(messages);
  }
}

// Export singleton instance
export const openRouterService = new OpenRouterService();