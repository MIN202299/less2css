import { LessVersion } from './types';

export const LESS_VERSIONS: LessVersion[] = [
  { label: 'v4.2.0 (Latest)', value: '4.2.0' },
  { label: 'v3.13.1', value: '3.13.1' },
  { label: 'v2.7.3', value: '2.7.3' },
];

export const DEFAULT_LESS_CODE = `// Welcome to Less2Css Pro!
// Try editing this code.

@primary-color: #3b82f6;
@padding: 1rem;

.card {
  background: white;
  border-radius: 8px;
  padding: @padding;
  
  h1 {
    color: @primary-color;
    font-size: 2rem;
    &:hover {
      color: darken(@primary-color, 10%);
    }
  }

  .content {
    margin-top: @padding;
    p {
      line-height: 1.5;
    }
  }
}
`;
