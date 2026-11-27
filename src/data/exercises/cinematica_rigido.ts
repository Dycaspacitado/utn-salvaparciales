import { Exercise } from '@/types/exercise';
import { CINEMATICA_RIGIDO_P1_P6 } from './cinematica_rigido_p1_p6';
import { CINEMATICA_RIGIDO_P7_P12 } from './cinematica_rigido_p7_p12';

export const CINEMATICA_RIGIDO_EXERCISES: Exercise[] = [
  ...CINEMATICA_RIGIDO_P1_P6,
  ...CINEMATICA_RIGIDO_P7_P12,
];
