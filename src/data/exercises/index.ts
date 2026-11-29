import { Exercise } from '@/types/exercise';
import { OPTICA_EXERCISES } from './optica';
import { CINEMATICA_EXERCISES } from './cinematica';
import { DINAMICA_EXERCISES } from './dinamica';
import { CINEMATICA_RIGIDO_EXERCISES } from './cinematica_rigido';
import { DINAMICA_RIGIDO_1_EXERCISES } from './dinamica_rigido_1';
import { DINAMICA_RIGIDO_2_EXERCISES } from './dinamica_rigido_2';
import { MOA_EXERCISES } from './moa';
import { FLUIDOS_EXERCISES } from './fluidos';
import { AM1_ALL_EXERCISES } from './am1';

export const ALL_EXERCISES: Exercise[] = [
  ...OPTICA_EXERCISES,
  ...CINEMATICA_EXERCISES,
  ...DINAMICA_EXERCISES,
  ...CINEMATICA_RIGIDO_EXERCISES,
  ...DINAMICA_RIGIDO_1_EXERCISES,
  ...DINAMICA_RIGIDO_2_EXERCISES,
  ...MOA_EXERCISES,
  ...FLUIDOS_EXERCISES,
  ...AM1_ALL_EXERCISES,
];

export const EXERCISES_BY_ID = new Map<string, Exercise>(
  ALL_EXERCISES.map((ex) => [ex.id, ex])
);

export const EXERCISES_BY_UNIT = new Map<string, Exercise[]>();
for (const ex of ALL_EXERCISES) {
  const list = EXERCISES_BY_UNIT.get(ex.unitId);
  if (list) {
    list.push(ex);
  } else {
    EXERCISES_BY_UNIT.set(ex.unitId, [ex]);
  }
}
for (const list of EXERCISES_BY_UNIT.values()) {
  list.sort((a, b) => a.number - b.number);
}

export const getExercisesByUnit = (unitId: string): Exercise[] => {
  return EXERCISES_BY_UNIT.get(unitId) ?? [];
};

export const getExerciseById = (exerciseId: string): Exercise | undefined => {
  return EXERCISES_BY_ID.get(exerciseId);
};

export const searchExercises = (query: string): Exercise[] => {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return ALL_EXERCISES;

  return ALL_EXERCISES.filter((ex) => {
    return (
      ex.title.toLowerCase().includes(cleanQuery) ||
      (ex.shortTitle?.toLowerCase().includes(cleanQuery) ?? false) ||
      (ex.shortSummary?.toLowerCase().includes(cleanQuery) ?? false) ||
      ex.officialExerciseRef.toLowerCase().includes(cleanQuery) ||
      ex.statement.toLowerCase().includes(cleanQuery) ||
      ex.number.toString() === cleanQuery ||
      ex.tags.some((tag) => tag.toLowerCase().includes(cleanQuery)) ||
      ex.unitId.toLowerCase().includes(cleanQuery)
    );
  });
};
