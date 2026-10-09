import { Exercise } from '@/types/exercise';
import { OPTICA_EXERCISES } from './optica';
import { CINEMATICA_EXERCISES } from './cinematica';
import { DINAMICA_EXERCISES } from './dinamica';

export const ALL_EXERCISES: Exercise[] = [
  ...OPTICA_EXERCISES,
  ...CINEMATICA_EXERCISES,
  ...DINAMICA_EXERCISES,
];

export const getExercisesByUnit = (unitId: string): Exercise[] => {
  return ALL_EXERCISES.filter((ex) => ex.unitId === unitId).sort((a, b) => a.number - b.number);
};

export const getExerciseById = (exerciseId: string): Exercise | undefined => {
  return ALL_EXERCISES.find((ex) => ex.id === exerciseId);
};

export const searchExercises = (query: string): Exercise[] => {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return ALL_EXERCISES;

  return ALL_EXERCISES.filter((ex) => {
    return (
      ex.title.toLowerCase().includes(cleanQuery) ||
      ex.officialExerciseRef.toLowerCase().includes(cleanQuery) ||
      ex.statement.toLowerCase().includes(cleanQuery) ||
      ex.number.toString() === cleanQuery ||
      ex.tags.some((tag) => tag.toLowerCase().includes(cleanQuery)) ||
      ex.unitId.toLowerCase().includes(cleanQuery)
    );
  });
};
