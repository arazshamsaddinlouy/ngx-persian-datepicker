import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnChanges,
  SimpleChanges,
  inject,
  HostListener,
  ElementRef,
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { JalaliCalendarService } from '../../calendar/jalali-calendar.service';
import { CalendarDate } from '../../models/calendar-date';
import { JalaliDate } from '../../models/jalali-date';
import { NumberUtils } from '../../utils/number.utils';

@Component({
  selector: 'ngx-date-picker',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
})
export class NgxDatePickerComponent implements OnInit, OnChanges {
  @HostListener('document:click', ['$event'])
  private readonly calendarService = inject(JalaliCalendarService);

  private readonly elementRef = inject(ElementRef);

  @Input()
  value?: JalaliDate;

  @Input()
  enableTime = false;

  @Input()
  format = 'YYYY/MM/DD';

  @Output()
  dateChange = new EventEmitter<JalaliDate>();

  year!: number;

  month!: number;

  hour = 0;

  minute = 0;

  days: CalendarDate[] = [];

  selectedDate?: CalendarDate;

  isOpen = false;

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

  years = Array.from({ length: 151 }, (_, index) => 1350 + index);

  ngOnInit(): void {
    if (this.value) {
      this.setDate(this.value);
    } else {
      this.initializeDate();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value'] && this.value) {
      this.setDate(this.value);
    }
  }

  handleOutsideClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (this.isOpen && !this.elementRef.nativeElement.contains(target)) {
      this.isOpen = false;
    }
  }

  cancel(): void {
    this.isOpen = false;
  }

  private initializeDate(): void {
    const today = this.calendarService.getToday();

    this.year = today.jy;

    this.month = today.jm;

    this.loadCalendar();

    this.selectDayByNumber(today.jd);
  }

  private setDate(date: JalaliDate): void {
    this.year = date.year;

    this.month = date.month;

    this.hour = date.hour ?? 0;

    this.minute = date.minute ?? 0;

    this.loadCalendar();

    this.selectDayByNumber(date.day);
  }

  private loadCalendar(): void {
    this.days = this.calendarService.getMonthDays(this.year, this.month);
  }

  toggleCalendar(): void {
    this.isOpen = !this.isOpen;
  }

  getCurrentMonthName(): string {
    return this.months.find((x) => x.value === this.month)?.label ?? '';
  }

  getFormattedDate(): string {
    if (!this.selectedDate?.jalaliDate) {
      return '';
    }

    const date = this.selectedDate.jalaliDate;

    let result = this.format;

    const year = this.formatNumber(date.year);

    const month = this.formatNumber(date.month.toString().padStart(2, '0') as any);

    const day = this.formatNumber(date.day.toString().padStart(2, '0') as any);

    const monthName = this.getMonthName(date.month);

    result = result.replace('YYYY', year);

    result = result.replace('MMMM', monthName);

    result = result.replace('MM', month);

    result = result.replace('DD', day);

    if (this.enableTime) {
      result += ` ${this.formatNumber(this.hour)}:${this.formatNumber(this.minute)}`;
    }

    return result;
  }

  getMonthName(month: number): string {
    return this.months.find((item) => item.value === month)?.label ?? '';
  }

  formatNumber(value: number): string {
    return NumberUtils.toPersian(value);
  }

  private selectDayByNumber(dayNumber: number): void {
    const selected = this.days.find((day) => !day.isEmpty && day.day === dayNumber);

    if (selected) {
      this.selectedDate = selected;
    }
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
    if (day.isEmpty || !day.jalaliDate) {
      return;
    }

    this.selectedDate = day;
  }

  changeTime(): void {
    this.emitChange();
  }

  private emitChange(): void {
    if (!this.selectedDate?.jalaliDate) {
      return;
    }

    this.dateChange.emit({
      ...this.selectedDate.jalaliDate,

      hour: this.hour,

      minute: this.minute,
    });
  }

  confirm(): void {
    if (!this.selectedDate?.jalaliDate) {
      return;
    }

    this.dateChange.emit({
      ...this.selectedDate.jalaliDate,

      hour: this.hour,

      minute: this.minute,
    });

    this.isOpen = false;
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
