const ID_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/**
 * Memformat string tanggal "YYYY-MM-DD" menjadi format Bahasa Indonesia,
 * misalnya "2027-01-04" -> "4 Januari 2027".
 */
export function formatDateId(dateString: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return dateString;
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = ID_MONTHS[monthIndex];
  if (!monthName || Number.isNaN(day)) return dateString;
  return `${day} ${monthName} ${year}`;
}
