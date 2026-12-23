import { PROGRAMS } from '../data/programs';

export async function fetchPrograms() {
  return PROGRAMS;
}

export async function fetchProgramById(id) {
  return PROGRAMS.find((p) => p.id === id) || null;
}
