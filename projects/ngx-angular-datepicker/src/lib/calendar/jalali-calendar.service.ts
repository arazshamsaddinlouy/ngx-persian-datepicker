import { Injectable } from '@angular/core';

import { toGregorian, toJalaali, isLeapJalaaliYear, jalaaliMonthLength } from 'jalaali-js';

import { CalendarDate } from '../models/calendar-date';

@Injectable({
  providedIn: 'root',
})
export class JalaliCalendarService {
  /**
   * Get current Jalali date
   */
  getToday(): {
    jy: number;
    jm: number;
    jd: number;
  } {
    const today = new Date();

    return toJalaali(today.getFullYear(), today.getMonth() + 1, today.getDate());
  }

  /**
   * Check Jalali leap year
   */
  isLeapYear(year: number): boolean {
    return isLeapJalaaliYear(year);
  }

  /**
   * Get number of days in Jalali month
   */
  getDaysInMonth(year: number, month: number): number {
    return jalaaliMonthLength(year, month);
  }

  /**
   * Generate calendar days
   */
  getMonthDays(year: number, month: number): CalendarDate[] {
    const days: CalendarDate[] = [];

    const firstDay = this.getFirstDayOfMonth(year, month);

    /**
     * Empty cells before first day
     */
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

    /**
     * Actual month days
     */
    for (let day = 1; day <= totalDays; day++) {
      days.push({
        day,

        month,

        year,

        isCurrentMonth: true,

        isToday: this.isToday(year, month, day),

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

  /**
   * Get first weekday of month
   *
   * Calendar starts Saturday
   */
  private getFirstDayOfMonth(year: number, month: number): number {
    const gregorian = toGregorian(year, month, 1);

    const date = new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd);

    /**
     * JS:
     * Sunday = 0
     * Monday = 1
     * ...
     * Saturday = 6
     *
     * Convert to:
     * Saturday = 0
     */
    return (date.getDay() + 1) % 7;
  }

  /**
   * Check if selected date is today
   */
  private isToday(year: number, month: number, day: number): boolean {
    const today = this.getToday();

    return today.jy === year && today.jm === month && today.jd === day;
  }
}
