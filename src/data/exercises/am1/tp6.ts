import { Exercise } from '@/types/exercise';
import { AM1_TP6_S1_EXERCISES } from './tp6_s1';
import { AM1_TP6_S2_EXERCISES } from './tp6_s2';
import { AM1_TP6_S3_EXERCISES } from './tp6_s3';
import { AM1_TP6_S4_EXERCISES } from './tp6_s4';

export const AM1_TP6_EXERCISES: Exercise[] = [
  ...AM1_TP6_S1_EXERCISES,
  ...AM1_TP6_S2_EXERCISES,
  ...AM1_TP6_S3_EXERCISES,
  ...AM1_TP6_S4_EXERCISES,
];
