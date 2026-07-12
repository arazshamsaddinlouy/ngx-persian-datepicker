import { Injectable } from '@angular/core';
import { CalendarDate } from '../models/calendar-date';

@Injectable({
  providedIn: 'root',
})
export class JalaliCalendarService {
  private readonly leapYears = [1, 5, 9, 13, 17, 22, 26, 30];

  isLeapYear(year: number): boolean {
    const remainder = year % 33;

    return this.leapYears.includes(remainder);
  }

  getDaysInMonth(year: number, month: number): number {
    // فروردین تا شهریور
    if (month >= 1 && month <= 6) {
      return 31;
    }

    // مهر تا بهمن
    if (month >= 7 && month <= 11) {
      return 30;
    }

    // اسفند
    return this.isLeapYear(year) ? 30 : 29;
  }

  getMonthDays(year: number, month: number): CalendarDate[] {
    const days: CalendarDate[] = [];

    const firstDay = this.getFirstDayOfMonth(year, month);

    // خانه های خالی قبل از شروع ماه

    for (let i = 0; i < firstDay; i++) {
      days.push({
        day: 0,
        month,
        year,
        isCurrentMonth: false,
        isToday: false,
        isEmpty: true,
      });
    }

    const totalDays = this.getDaysInMonth(year, month);

    // روزهای ماه

    for (let day = 1; day <= totalDays; day++) {
      days.push({
        day,

        month,

        year,

        isCurrentMonth: true,

        isToday: false,

        isEmpty: false,

        jalaliDate: {
          year,

          month,

          day,
        },
      });
    }

    return days;
  }

  private getFirstDayOfMonth(year: number, month: number): number {
    /**
     * موقت:
     * بعداً این قسمت را با
     * Jalali -> Gregorian conversion
     * جایگزین می‌کنیم.
     */

    const date = new Date(year, month - 1, 1);

    /**
     * JavaScript:
     * 0 = Sunday
     * 6 = Saturday
     *
     * برای تقویم شمسی با شروع شنبه
     * تبدیل می‌کنیم.
     */

    return date.getDay();
  }
}
