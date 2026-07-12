export class JalaliDateUtils {
  static jalaliToGregorian(jy: number, jm: number, jd: number): Date {
    return new Date();
  }

  static gregorianToJalali(date: Date) {
    return {
      year: 1405,
      month: 1,
      day: 1,
    };
  }
}
