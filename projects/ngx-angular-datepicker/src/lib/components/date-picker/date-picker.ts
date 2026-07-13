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
  forwardRef,
} from '@angular/core';

import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

import { JalaliCalendarService } from '../../calendar/jalali-calendar.service';
import { CalendarDate } from '../../models/calendar-date';
import { JalaliDate } from '../../models/jalali-date';
import { NumberUtils } from '../../utils/number.utils';

@Component({
  selector: 'ngx-date-picker',
  standalone: true,
  imports: [FormsModule],

  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NgxDatePickerComponent),
      multi: true,
    },
  ],

  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
})
export class NgxDatePickerComponent implements OnInit, OnChanges, ControlValueAccessor {
  @HostListener('document:click', ['$event'])
  private readonly calendarService = inject(JalaliCalendarService);

  private readonly elementRef = inject(ElementRef);
  private onChange = (_value: JalaliDate | null) => {};

  private onTouched = () => {};

  @Input()
  value?: JalaliDate;

  @Input()
  placeholder = 'انتخاب تاریخ';

  @Input()
  disabled = false;

  @Input()
  minDate?: JalaliDate;

  @Input()
  maxDate?: JalaliDate;

  @Input()
  disabledDates: JalaliDate[] = [];

  @Input()
  enableTime = false;

  @Input()
  format = 'YYYY/MM/DD';

  @Output()
  dateChange = new EventEmitter<JalaliDate>();

  /**
   * Actual confirmed value
   * This is what input displays
   */
  confirmedDate?: CalendarDate;

  /**
   * Temporary value while popup is open
   */
  draftDate?: CalendarDate;

  confirmedHour = 0;

  confirmedMinute = 0;

  draftHour = 0;

  draftMinute = 0;

  year!: number;

  month!: number;

  days: CalendarDate[] = [];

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

  writeValue(value: JalaliDate | null): void {
    if (!value) {
      return;
    }

    this.setDate(value);
  }

  registerOnChange(fn: (value: JalaliDate | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }
  handleOutsideClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (this.isOpen && !this.elementRef.nativeElement.contains(target)) {
      this.cancel();
    }
  }
  private initializeDate(): void {
    const today = this.calendarService.getToday();

    this.year = today.jy;

    this.month = today.jm;

    this.loadCalendar();

    const todayDate = this.days.find((day) => day.day === today.jd && !day.isEmpty);

    if (todayDate) {
      this.confirmedDate = todayDate;

      this.draftDate = todayDate;
    }

    this.confirmedHour = 0;

    this.confirmedMinute = 0;

    this.draftHour = 0;

    this.draftMinute = 0;
  }

  private setDate(date: JalaliDate): void {
    this.year = date.year;

    this.month = date.month;

    // Set time values
    this.confirmedHour = date.hour ?? 0;

    this.confirmedMinute = date.minute ?? 0;

    this.draftHour = this.confirmedHour;

    this.draftMinute = this.confirmedMinute;

    this.loadCalendar();

    const selected = this.days.find(
      (day) =>
        !day.isEmpty &&
        day.jalaliDate?.year === date.year &&
        day.jalaliDate?.month === date.month &&
        day.jalaliDate?.day === date.day,
    );

    if (selected) {
      this.confirmedDate = selected;

      this.draftDate = selected;
    }
  }

  private loadCalendar(): void {
    this.days = this.calendarService.getMonthDays(this.year, this.month);
  }

  toggleCalendar(): void {
    if (this.disabled) {
      return;
    }

    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      this.draftDate = this.confirmedDate;

      this.draftHour = this.confirmedHour;

      this.draftMinute = this.confirmedMinute;
    }
  }
  confirm(): void {
    const date = this.draftDate?.jalaliDate;

    if (!date || !this.draftDate) {
      return;
    }

    this.confirmedDate = this.draftDate;

    this.confirmedHour = this.draftHour;

    this.confirmedMinute = this.draftMinute;
    this.onChange({
      year: date.year,

      month: date.month,

      day: date.day,

      hour: this.confirmedHour,

      minute: this.confirmedMinute,
    });

    this.onTouched();
    this.dateChange.emit({
      year: date.year,

      month: date.month,

      day: date.day,

      hour: this.confirmedHour,

      minute: this.confirmedMinute,
    });

    this.isOpen = false;
  }

  cancel(): void {
    this.draftDate = this.confirmedDate;

    this.draftHour = this.confirmedHour;

    this.draftMinute = this.confirmedMinute;

    this.isOpen = false;
  }

  private compareDates(a: JalaliDate, b: JalaliDate): number {
    if (a.year !== b.year) {
      return a.year - b.year;
    }

    if (a.month !== b.month) {
      return a.month - b.month;
    }

    return a.day - b.day;
  }

  isOutOfRange(day: CalendarDate): boolean {
    if (!day.jalaliDate) {
      return true;
    }

    if (this.minDate && this.compareDates(day.jalaliDate, this.minDate) < 0) {
      return true;
    }

    if (this.maxDate && this.compareDates(day.jalaliDate, this.maxDate) > 0) {
      return true;
    }

    return false;
  }

  isDisabled(day: CalendarDate): boolean {
    if (!day.jalaliDate) {
      return true;
    }

    if (this.isOutOfRange(day)) {
      return true;
    }

    return this.disabledDates.some(
      (item) =>
        item.year === day.jalaliDate!.year &&
        item.month === day.jalaliDate!.month &&
        item.day === day.jalaliDate!.day,
    );
  }

  selectDay(day: CalendarDate): void {
    if (this.isDisabled(day)) {
      return;
    }

    if (day.isEmpty || !day.jalaliDate) {
      return;
    }

    this.draftDate = day;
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

  isSelected(day: CalendarDate): boolean {
    if (!this.draftDate) {
      return false;
    }

    return (
      this.draftDate.day === day.day &&
      this.draftDate.month === day.month &&
      this.draftDate.year === day.year
    );
  }

  getCurrentMonthName(): string {
    return this.months.find((item) => item.value === this.month)?.label ?? '';
  }

  getFormattedDate(): string {
    if (!this.confirmedDate?.jalaliDate) {
      return '';
    }

    const date = this.confirmedDate.jalaliDate;

    let result = this.format;

    const year = this.formatNumber(date.year);

    const month = this.formatNumber(String(date.month).padStart(2, '0'));

    const day = this.formatNumber(String(date.day).padStart(2, '0'));

    result = result.replace('YYYY', year);

    result = result.replace('MMMM', this.getMonthName(date.month));

    result = result.replace('MM', month);

    result = result.replace('DD', day);

    if (this.enableTime) {
      result += ` ${this.formatNumber(this.confirmedHour)}:${this.formatNumber(this.confirmedMinute)}`;
    }

    return result;
  }

  getMonthName(month: number): string {
    return this.months.find((item) => item.value === month)?.label ?? '';
  }

  formatNumber(value: number | string): string {
    return NumberUtils.toPersian(Number(value));
  }

  changeHour(value: number): void {
    this.draftHour = value;
  }

  changeMinute(value: number): void {
    this.draftMinute = value;
  }

  get hours(): number[] {
    return Array.from({ length: 24 }, (_, i) => i);
  }

  get minutes(): number[] {
    return Array.from({ length: 60 }, (_, i) => i);
  }
}
