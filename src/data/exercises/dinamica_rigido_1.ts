import { Exercise } from '@/types/exercise';
import { DINAMICA_RIGIDO_P1_P16 } from './dinamica_rigido_p1_p16';
import { DINAMICA_RIGIDO_P17_P32 } from './dinamica_rigido_p17_p32';

export const DINAMICA_RIGIDO_1_EXERCISES: Exercise[] = [
  ...DINAMICA_RIGIDO_P1_P16,
  ...DINAMICA_RIGIDO_P17_P32,
];
