export interface Stats {
  before: string;
  after: string;
  diff: string;
  diffPercent: string;
  raw: {
    before: number;
    after: number;
  };
}

export interface StageStats {
  Stage: string;
  Tool: string;
  Before: string;
  After: string;
  Difference: string;
  raw: {
    before: number;
    after: number;
  };
}
