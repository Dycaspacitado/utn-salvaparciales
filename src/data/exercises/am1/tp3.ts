import { Exercise } from '@/types/exercise';
import { AM1_TP3_S1_EXERCISES } from './tp3_s1';
import { AM1_TP3_S2_EXERCISES } from './tp3_s2';
import { AM1_TP3_S3_EXERCISES } from './tp3_s3';
import { AM1_TP3_S4_EXERCISES } from './tp3_s4';

export const AM1_TP3_EXERCISES: Exercise[] = [
  ...AM1_TP3_S1_EXERCISES,
  ...AM1_TP3_S2_EXERCISES,
  ...AM1_TP3_S3_EXERCISES,
  ...AM1_TP3_S4_EXERCISES,
];
