
export type AppPhase = 'loading' | 'new-year' | 'birthday-reveal' | 'dashboard' | 'letter';

export interface WishResponse {
  poem: string;
  heartfeltMessage: string;
  futureVision: string;
}
