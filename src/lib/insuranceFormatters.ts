/**
 * Formats a number as Iranian Rials with thousands separator
 */
export function formatRial(amount: number): string {
  return amount.toLocaleString('fa-IR') + ' ریال';
}

/**
 * Formats a number as Toman with thousands separator
 */
export function formatToman(amountInRial: number): string {
  const toman = Math.floor(amountInRial / 10);
  return toman.toLocaleString('fa-IR') + ' تومان';
}

/**
 * Converts English/ASCII digits to Farsi digits for display
 */
export function toFarsiDigits(val: string | number): string {
  if (val === undefined || val === null) return '';
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return val
    .toString()
    .replace(/[0-9]/g, (w) => farsiDigits[parseInt(w, 10)]);
}

/**
 * Generates and downloads a clean CSV file with UTF-8 BOM encoding for Persian support in Excel
 */
export function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]): void {
  const processRow = (row: (string | number)[]) => {
    return row
      .map((val) => {
        let text = val === null || val === undefined ? '' : String(val);
        // Escape double quotes
        text = text.replace(/"/g, '""');
        if (text.search(/("|,|\n)/g) >= 0) {
          text = `"${text}"`;
        }
        return text;
      })
      .join(',');
  };

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(processRow)].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
