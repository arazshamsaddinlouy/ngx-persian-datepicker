import { Component, inject } from '@angular/core';
import { JalaliCalendarService } from '../../calendar/jalali-calendar.service';
import { CalendarDate } from '../../models/calendar-date';

@Component({
  selector: 'ngx-date-picker',
  standalone: true,
  imports: [],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
})
export class NgxDatePickerComponent {
  private calendarService = inject(JalaliCalendarService);

  year = 1405;

  month = 1;

  days: CalendarDate[] = [];

  selectedDate?: CalendarDate;

  months = [
    { value: 1, label: 'فروردین' },
    { value: 2, label: 'اردیبهشت' },
    { value: 3, label: 'خرداد' },
    { value: 4, label: 'تیر' },
    { value: 5, label: 'مرداد' },
    { value: 6, label: 'شهریور' },
    { value: 7, label: 'مهر' },
    { value: 8, label: 'آبان' },
    { value: 9, label: 'آذر' },
    { value: 10, label: 'دی' },
    { value: 11, label: 'بهمن' },
    { value: 12, label: 'اسفند' },
  ];

  years = Array.from({ length: 201 }, (_, index) => 1300 + index);

  constructor() {
    this.loadCalendar();
  }

  loadCalendar(): void {
    this.days = this.calendarService.getMonthDays(this.year, this.month);
  }

  previousMonth(): void {
    if (this.month === 1) {
      this.month = 12;
      this.year--;
    } else {
      this.month--;
    }

    this.loadCalendar();
  }

  nextMonth(): void {
    if (this.month === 12) {
      this.month = 1;
      this.year++;
    } else {
      this.month++;
    }

    this.loadCalendar();
  }

  changeMonth(month: number): void {
    this.month = month;

    this.loadCalendar();
  }

  changeYear(year: number): void {
    this.year = year;

    this.loadCalendar();
  }

  selectDay(day: CalendarDate): void {
    if (day.isEmpty) {
      return;
    }

    this.selectedDate = day;

    console.log('Selected Date:', day.jalaliDate);
  }

  isSelected(day: CalendarDate): boolean {
    if (!this.selectedDate) {
      return false;
    }

    return (
      this.selectedDate.day === day.day &&
      this.selectedDate.month === day.month &&
      this.selectedDate.year === day.year
    );
  }
}
