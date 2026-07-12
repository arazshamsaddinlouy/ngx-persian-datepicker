export class NumberUtils {
  private static readonly persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  private static readonly arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  /**
   * Convert English numbers to Persian numbers
   *
   * 1405 => ۱۴۰۵
   */
  static toPersian(value: number | string): string {
    return String(value).replace(/\d/g, (digit) => this.persianNumbers[Number(digit)]);
  }

  /**
   * Convert Persian and Arabic numbers to English
   *
   * ۱۴۰۵ => 1405
   */
  static toEnglish(value: string): string {
    return value
      .replace(/[۰-۹]/g, (digit) => String(this.persianNumbers.indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String(this.arabicNumbers.indexOf(digit)));
  }

  /**
   * Format Jalali date with Persian digits
   *
   * 1405/4/20 => ۱۴۰۵/۴/۲۰
   */
  static formatDate(year: number, month: number, day: number): string {
    return [this.toPersian(year), this.toPersian(month), this.toPersian(day)].join('/');
  }
}
