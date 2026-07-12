import { Component } from '@angular/core';
import { NgxDatePickerComponent, JalaliDate } from 'ngx-angular-datepicker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgxDatePickerComponent],
  template: `
    <div class="container">
      <h2>ngx-angular-datepicker Demo</h2>

      <ngx-date-picker
        format="DD MMMM YYYY"
        [value]="selectedDate"
        [enableTime]="true"
        (dateChange)="onDateChange($event)"
      >
      </ngx-date-picker>

      @if (selectedDate) {
        <div class="result">
          <div>تاریخ انتخاب شده:</div>

          <strong>
            {{ selectedDate.year }}

            /

            {{ selectedDate.month }}

            /

            {{ selectedDate.day }}
          </strong>

          @if (selectedDate.hour !== undefined) {
            <div class="time">
              ساعت:

              {{ selectedDate.hour }}

              :

              {{ selectedDate.minute }}
            </div>
          }
        </div>
      }
    </div>
  `,

  styles: `
    .container {
      padding: 40px;

      direction: rtl;

      font-family: Arial, sans-serif;
    }

    .result {
      margin-top: 20px;

      padding: 16px 24px;

      border-radius: 14px;

      background: #f3f4f6;

      width: fit-content;

      font-size: 16px;

      line-height: 2;
    }

    .time {
      margin-top: 8px;

      color: #4f46e5;

      font-weight: 600;
    }
  `,
})
export class App {
  selectedDate: JalaliDate = {
    year: 1400,
    month: 4,
    day: 10,
    hour: 14,
    minute: 30,
  };

  onDateChange(date: JalaliDate): void {
    console.log('Selected date:', date);

    this.selectedDate = date;
  }
}
