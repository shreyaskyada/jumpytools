export type SortOrder = 'none' | 'asc' | 'desc';
export type NumberDelimiter = 'space' | 'comma' | 'newline';

export interface NumberRandomizerState {
  min: string;
  max: string;
  count: string;
  allowDuplicates: boolean;
  sortBy: SortOrder;
  delimiter: NumberDelimiter;
  output: string;
}
