import { Exercise } from '@/types/exercise';
import { AM1_TP5_S1_EXERCISES } from './tp5_s1';
import { AM1_TP5_S2_EXERCISES } from './tp5_s2';
import { AM1_TP5_S3_EXERCISES } from './tp5_s3';

export const AM1_TP5_EXERCISES: Exercise[] = [
  ...AM1_TP5_S1_EXERCISES,
  ...AM1_TP5_S2_EXERCISES,
  ...AM1_TP5_S3_EXERCISES,
];
