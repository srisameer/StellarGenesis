
export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER'
}

export interface Point {
  x: number;
  y: number;
}

export interface Entity extends Point {
  radius: number;
  color: string;
}

export interface Particle extends Entity {
  vx: number;
  vy: number;
  life: number;
  size: number;
}

export interface DebrisFeature {
  x: number;
  y: number;
  size: number;
  opacity: number;
}

export interface Debris extends Entity {
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  vertices: Point[];
  features: DebrisFeature[];
}

export interface Singularity extends Entity {
  pullRadius: number;
  pulse: number;
}

export interface SingularityWarning extends Point {
  radius: number;
  timer: number;
  maxTimer: number;
}

export interface Collectible extends Entity {
  type: 'growth' | 'super';
  pulse: number;
}

export interface IncomingWarning extends Point {
  angle: number;
  timer: number;
  speed: number;
  radius: number;
}
