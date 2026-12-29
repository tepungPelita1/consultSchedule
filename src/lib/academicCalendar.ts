// Kalendar akademik UiTM Kumpulan B (diploma / ijazah) — sumber: bilauitmcuti.com,
// sesi B-20264 (Sep 2026 – Feb 2027) dan B-20272 (Mac – Jul 2027).
// Tambah tempoh sesi baharu di bawah bila kalendarnya keluar.

import { differenceInCalendarDays, parseISO } from 'date-fns'
import type { TranslationKey } from './i18n'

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
