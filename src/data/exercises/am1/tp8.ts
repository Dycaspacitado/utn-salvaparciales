import { Exercise } from '@/types/exercise';
import { AM1_TP8_S1_EXERCISES } from './tp8_s1';
import { AM1_TP8_S2_EXERCISES } from './tp8_s2';
import { AM1_TP8_S3_EXERCISES } from './tp8_s3';
import { AM1_TP8_S4_EXERCISES } from './tp8_s4';

export const AM1_TP8_EXERCISES: Exercise[] = [
  ...AM1_TP8_S1_EXERCISES,
  ...AM1_TP8_S2_EXERCISES,
  ...AM1_TP8_S3_EXERCISES,
  ...AM1_TP8_S4_EXERCISES,
];
