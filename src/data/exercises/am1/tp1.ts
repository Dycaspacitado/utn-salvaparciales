import { Exercise } from '@/types/exercise';
import { AM1_TP1_S1_EXERCISES } from './tp1_s1';
import { AM1_TP1_S2_EXERCISES } from './tp1_s2';

export const AM1_TP1_EXERCISES: Exercise[] = [
  ...AM1_TP1_S1_EXERCISES,
  ...AM1_TP1_S2_EXERCISES,
];
