export interface UrlEncoderDecoderState {
  input: string;
  output: string;
  error: string | null;
  mode: 'encode' | 'decode';
  copied: boolean;
}
