import type { Status } from '../data/countries';
import type { ContinentKey, Difficulty } from '../engine/pool';
import type { Medal } from '../engine/round';

export const CONTINENT_KEYS: readonly ContinentKey[] = ['africa', 'americas', 'asia', 'europe', 'oceania', 'world'];

export const CONTINENT_LABEL: Record<ContinentKey, string> = {
  world: 'Mundo',
  africa: 'África',
  americas: 'Américas',
  asia: 'Ásia',
  europe: 'Europa',
  oceania: 'Oceania',
};

export const CONTINENT_FROM: Record<ContinentKey, string> = {
  world: 'do Mundo',
  africa: 'da África',
  americas: 'das Américas',
  asia: 'da Ásia',
  europe: 'da Europa',
  oceania: 'da Oceania',
};

export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard', 'general'];

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Fácil',
  medium: 'Médio',
  hard: 'Difícil',
  general: 'Geral',
};

export const MEDAL_LABEL: Record<Medal, string> = {
  gold: '🥇 Ouro',
  silver: '🥈 Prata',
  bronze: '🥉 Bronze',
};

export const STATUS_BADGE: Record<Status, string> = {
  un: 'ONU',
  nonMember: 'Não-membro',
  ukNation: 'Nação do Reino Unido',
  territory: 'Território',
  organization: 'Organização',
};
