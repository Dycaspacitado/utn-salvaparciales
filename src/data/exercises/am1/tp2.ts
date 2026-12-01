import { Exercise } from '@/types/exercise';
import { AM1_TP2_S1_EXERCISES } from './tp2_s1';
import { AM1_TP2_S2_EXERCISES } from './tp2_s2';
import { AM1_TP2_S3_EXERCISES } from './tp2_s3';
import { AM1_TP2_S4_EXERCISES } from './tp2_s4';

export const AM1_TP2_EXERCISES: Exercise[] = [
  ...AM1_TP2_S1_EXERCISES,
  ...AM1_TP2_S2_EXERCISES,
  ...AM1_TP2_S3_EXERCISES,
  ...AM1_TP2_S4_EXERCISES,
];
