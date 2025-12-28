export type TileType = 'EMPTY' | 'WALL' | 'PLAYER' | 'CHALLENGE_VAR' | 'CHALLENGE_FUNC' | 'CHALLENGE_LOOP' | 'CHALLENGE_DOM' | 'DOOR';

export interface Position {
  x: number;
  y: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  hint: string; // Static fallback hint
  type: 'VARIABLE' | 'FUNCTION' | 'LOOP' | 'DOM';
  validationCode: string; // Hidden code to validate the user's solution
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface LogEntry {
  type: 'log' | 'error' | 'system' | 'success';
  message: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}
