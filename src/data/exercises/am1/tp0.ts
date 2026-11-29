import { Exercise } from '@/types/exercise';
import { AM1_TP0_S1_EXERCISES } from './tp0_s1';
import { AM1_TP0_S2_EXERCISES } from './tp0_s2';

export const AM1_TP0_EXERCISES: Exercise[] = [
  ...AM1_TP0_S1_EXERCISES,
  ...AM1_TP0_S2_EXERCISES,
];
