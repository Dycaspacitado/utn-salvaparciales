import { Exercise } from '@/types/exercise';
import { AM1_TP7_S1_EXERCISES } from './tp7_s1';
import { AM1_TP7_S2_EXERCISES } from './tp7_s2';

export const AM1_TP7_EXERCISES: Exercise[] = [
  ...AM1_TP7_S1_EXERCISES,
  ...AM1_TP7_S2_EXERCISES,
];
