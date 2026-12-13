export interface Page {
  template: string;
  context: Record<string, unknown>;
}

export type Pages = Record<string, Page>;
