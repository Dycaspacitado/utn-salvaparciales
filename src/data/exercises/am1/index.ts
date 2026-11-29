import { Exercise } from '@/types/exercise';
import { AM1_TP0_EXERCISES } from './tp0';
import { AM1_TP1_EXERCISES } from './tp1';
import { AM1_TP2_EXERCISES } from './tp2';
import { AM1_TP3_EXERCISES } from './tp3';
import { AM1_TP4_1_EXERCISES } from './tp4_1';
import { AM1_TP4_2_EXERCISES } from './tp4_2';
import { AM1_TP5_EXERCISES } from './tp5';
import { AM1_TP6_EXERCISES } from './tp6';
import { AM1_TP7_EXERCISES } from './tp7';
import { AM1_TP8_EXERCISES } from './tp8';

export {
  AM1_TP0_EXERCISES,
  AM1_TP1_EXERCISES,
  AM1_TP2_EXERCISES,
  AM1_TP3_EXERCISES,
  AM1_TP4_1_EXERCISES,
  AM1_TP4_2_EXERCISES,
  AM1_TP5_EXERCISES,
  AM1_TP6_EXERCISES,
  AM1_TP7_EXERCISES,
  AM1_TP8_EXERCISES,
};

export const AM1_ALL_EXERCISES: Exercise[] = [
  ...AM1_TP0_EXERCISES,
  ...AM1_TP1_EXERCISES,
  ...AM1_TP2_EXERCISES,
  ...AM1_TP3_EXERCISES,
  ...AM1_TP4_1_EXERCISES,
  ...AM1_TP4_2_EXERCISES,
  ...AM1_TP5_EXERCISES,
  ...AM1_TP6_EXERCISES,
  ...AM1_TP7_EXERCISES,
  ...AM1_TP8_EXERCISES,
];
