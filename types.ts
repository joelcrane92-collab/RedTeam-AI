export interface TranscriptSegment {
  speaker: string;
  text: string;
  timestamp: string;
}

export interface SentimentPoint {
  time: string;
  score: number; // 0 to 100
  label: string;
}

export interface RedTeamData {
  strongPoints: string[];
  vulnerabilities: string[];
}

export interface AnalysisResult {
  transcript: TranscriptSegment[];
  sentiment: SentimentPoint[];
  redTeam: RedTeamData;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}