import { Injectable } from '@angular/core';
import { CalendarDate } from '../models/calendar-date';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  getMonthDays(year: number, month: number): CalendarDate[] {
    const result: CalendarDate[] = [];

    const daysInMonth = 31; // فعلاً موقت، بعداً Jalali engine می‌آید

    for (let day = 1; day <= daysInMonth; day++) {
      result.push({
        day,

        month,

        year,

        isCurrentMonth: true,

        isToday: false,

        jalaliDate: {
          year,
          month,
          day,
        },
      });
    }

    return result;
  }
}
