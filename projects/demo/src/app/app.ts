import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { NgxDatePickerComponent, JalaliDate } from 'ngx-angular-datepicker';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [ReactiveFormsModule, NgxDatePickerComponent],

  template: `
    <div class="container">
      <h2>ngx-angular-datepicker Demo</h2>

      <ngx-date-picker
        placeholder="تاریخ تولد"
        [formControl]="birthDate"
        [minDate]="{
          year: 1405,
          month: 4,
          day: 1,
        }"
        [maxDate]="{
          year: 1405,
          month: 6,
          day: 1,
        }"
        [disabledDates]="[
          {
            year: 1405,
            month: 4,
            day: 10,
          },
          {
            year: 1405,
            month: 4,
            day: 11,
          },
        ]"
        [enableTime]="true"
      >
      </ngx-date-picker>

      @if (birthDate.value) {
        <div class="result">
          <div>تاریخ انتخابی:</div>

          <div>
            {{ birthDate.value.year }}

            /

            {{ birthDate.value.month }}

            /

            {{ birthDate.value.day }}
          </div>

          @if (birthDate.value.hour !== undefined) {
            <div class="time">
              ساعت:

              {{ birthDate.value.hour }}

              :

              {{ birthDate.value.minute }}
            </div>
          }
        </div>
      }

      <button class="btn" (click)="setDefaultDate()">ست کردن تاریخ</button>

      <button class="btn danger" (click)="disablePicker()">Disable</button>

      <button class="btn" (click)="enablePicker()">Enable</button>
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

    .btn {
      margin-top: 20px;

      margin-left: 10px;

      padding: 10px 18px;

      border: none;

      border-radius: 10px;

      background: #4f46e5;

      color: white;

      cursor: pointer;
    }

    .danger {
      background: #dc2626;
    }
  `,
})
export class App {
  birthDate = new FormControl<JalaliDate | null>({
    year: 1405,

    month: 4,

    day: 20,

    hour: 14,

    minute: 30,
  });

  setDefaultDate(): void {
    this.birthDate.setValue({
      year: 1405,

      month: 5,

      day: 15,

      hour: 10,

      minute: 45,
    });
  }

  disablePicker(): void {
    this.birthDate.disable();
  }

  enablePicker(): void {
    this.birthDate.enable();
  }
}
