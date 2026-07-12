export interface CalendarDate {
  day: number;

  month: number;

  year: number;

  isCurrentMonth: boolean;

  isToday: boolean;

  isEmpty: boolean;

  jalaliDate?: {
    year: number;

    month: number;

    day: number;
  };
}
