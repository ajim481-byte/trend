
export interface Trend {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  concept: string;
  usage: string[];
  keywords: string[];
  colorTheme: string;
  imagePlaceholder: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export enum GenerationState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
