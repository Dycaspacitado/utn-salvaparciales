import { Exercise } from '@/types/exercise';
import { DINAMICA_RIGIDO_P33_P47 } from './dinamica_rigido_p33_p47';
import { DINAMICA_RIGIDO_P48_P62 } from './dinamica_rigido_p48_p62';

export const DINAMICA_RIGIDO_2_EXERCISES: Exercise[] = [
  ...DINAMICA_RIGIDO_P33_P47,
  ...DINAMICA_RIGIDO_P48_P62,
];
