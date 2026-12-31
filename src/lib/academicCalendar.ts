// Kalendar akademik UiTM Kumpulan B (diploma / ijazah) — sumber: bilauitmcuti.com,
// sesi B-20264 (Sep 2026 – Feb 2027) dan B-20272 (Mac – Jul 2027).
// Tambah tempoh sesi baharu di bawah bila kalendarnya keluar.

import { addDays, differenceInCalendarDays, format, parseISO } from 'date-fns'
import type { Lang, TranslationKey } from './i18n'
import type { Weekday } from './types'

type Period =
  /** Minggu kuliah: `week` ialah nombor minggu bagi Isnin `from`. */
  | { from: string; week: number }
  /** Bukan kuliah: tidak dikira dalam nombor minggu. */
  | { from: string; label: TranslationKey }

/** Setiap tempoh bermula pada Isnin `from` dan tamat bila tempoh berikutnya bermula. */
const PERIODS: Period[] = [
  { from: '2026-09-28', week: 1 },
  { from: '2026-12-21', label: 'weekMidBreak' },
  { from: '2026-12-28', week: 13 },
  { from: '2027-01-11', label: 'weekStudy' },
  { from: '2027-01-18', label: 'weekExam' },
  { from: '2027-02-08', label: 'weekSemBreak' },
  { from: '2027-03-15', week: 1 },
  { from: '2027-05-31', label: 'weekMidBreak' },
  { from: '2027-06-07', week: 12 },
  { from: '2027-06-28', label: 'weekStudy' },
  { from: '2027-07-05', label: 'weekExam' },
  { from: '2027-07-26', label: 'weekSemBreak' },
]

/** Isnin pertama selepas kalendar di atas habis. */
const CALENDAR_END = '2027-09-20'

/**
 * Cuti umum Melaka (UiTM Jasin) yang jatuh pada Isnin–Jumaat, hingga CALENDAR_END.
 * Sumber: bilauitmcuti.com. Tarikh Raya boleh berubah ikut pengumuman rasmi.
 */
const PUBLIC_HOLIDAYS: Record<string, Record<Lang, string>> = {
  '2027-01-01': { en: 'New Year’s Day', ms: 'Tahun Baru' },
  '2027-02-08': { en: 'Chinese New Year (replacement)', ms: 'Tahun Baru Cina (ganti)' },
  '2027-03-10': { en: 'Hari Raya Aidilfitri', ms: 'Hari Raya Aidilfitri' },
  '2027-03-11': { en: 'Hari Raya Aidilfitri (day 2)', ms: 'Hari Raya Aidilfitri (hari kedua)' },
  '2027-05-17': { en: 'Hari Raya Aidiladha', ms: 'Hari Raya Aidiladha' },
  '2027-05-20': { en: 'Wesak Day', ms: 'Hari Wesak' },
  '2027-06-07': { en: 'Agong’s Birthday', ms: 'Hari Keputeraan Agong' },
  '2027-08-16': { en: 'Prophet Muhammad’s Birthday (replacement)', ms: 'Maulidur Rasul (ganti)' },
  '2027-08-24': { en: 'Melaka Governor’s Birthday', ms: 'Hari Jadi TYT Melaka' },
  '2027-08-31': { en: 'National Day', ms: 'Hari Kebangsaan' },
  '2027-09-16': { en: 'Malaysia Day', ms: 'Hari Malaysia' },
}

/** Nama cuti umum pada hari itu, atau null kalau bukan cuti. */
export function publicHoliday(weekStart: string, day: Weekday, lang: Lang): string | null {
  const date = format(addDays(parseISO(weekStart), day - 1), 'yyyy-MM-dd')
  return PUBLIC_HOLIDAYS[date]?.[lang] ?? null
}

/**
 * Label minggu bagi Isnin `weekStart`: "Week 13" untuk minggu kuliah, atau
 * nama tempohnya (cuti, ulang kaji, peperiksaan). null = di luar kalendar.
 */
export function academicWeekLabel(
  weekStart: string,
  t: (key: TranslationKey) => string,
): string | null {
  if (weekStart >= CALENDAR_END) return null
  const period = PERIODS.findLast((p) => p.from <= weekStart)
  if (!period) return null
  if ('label' in period) return t(period.label)
  const weeksIn = Math.floor(
    differenceInCalendarDays(parseISO(weekStart), parseISO(period.from)) / 7,
  )
  return t('weekLabel').replace('{n}', String(period.week + weeksIn))
}
