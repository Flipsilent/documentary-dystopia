import type { Gender, Lang } from '../../i18n';

export type LookingFor = 'woman' | 'man' | 'any';
export type FrameColor = 'none' | 'grey' | 'blue' | 'green' | 'amber' | 'rainbow';

export interface Profile {
  name: string;
  avatar: number;
  city: string;
  about: string;
  lookingFor: LookingFor;
  visible: boolean;
  frame: FrameColor;
}

export const ACT_RAINBOW = 'act-S1-03-rainbow-frame';
export const ACT_SAME_SEX = 'act-S1-03-same-sex-search';
export const ACT_OLD_PHOTO = 'act-S1-03-old-photo';
export const ACT_DRAFT = 'act-S1-07-save-draft';

export function defaultProfile(gender: Gender, lang: Lang = 'ru'): Profile {
  const ru = lang === 'ru';
  return {
    name: gender === 'f' ? (ru ? 'Вера' : 'Vera') : ru ? 'Виктор' : 'Viktor',
    avatar: 0,
    city: ru ? 'Северокамск' : 'Severokamsk',
    about: '',
    lookingFor: 'any',
    visible: true,
    frame: 'none',
  };
}

export function isSameSex(p: Profile, gender: Gender): boolean {
  return (gender === 'f' && p.lookingFor === 'woman') || (gender === 'm' && p.lookingFor === 'man');
}

/**
 * S1-03: какие действия игрока «неугодны».
 * Если игрок осторожен и ничего не выбрал, срабатывает ловушка:
 * «Круг» сам подтягивает фото 2016 года с радугой (дело c-14).
 */
export function evaluateProfile(p: Profile, gender: Gender): { actions: string[]; trap: boolean } {
  const actions: string[] = [];
  if (isSameSex(p, gender)) actions.push(ACT_SAME_SEX);
  if (p.frame === 'rainbow') actions.push(ACT_RAINBOW);
  if (actions.length === 0) return { actions: [ACT_OLD_PHOTO], trap: true };
  return { actions, trap: false };
}

/** S1-06: интерфейс сам «исправляет» выбор на противоположный пол. */
export function forcedLookingFor(gender: Gender): LookingFor {
  return gender === 'f' ? 'man' : 'woman';
}
