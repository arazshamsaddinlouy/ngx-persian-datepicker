# ngx-angular-datepicker

A modern **Persian Jalali (Shamsi) Datepicker** component for Angular applications.

`ngx-angular-datepicker` is a lightweight Angular standalone datepicker designed for Persian applications with full Jalali calendar support, RTL layout, Persian numbers, custom date formats, and optional time picker.

## Features

✨ Features included:

- 🇮🇷 Jalali (Shamsi) calendar support
- 🔢 Persian number formatting
- ↔️ RTL support
- 📅 Month and year selection
- ⏰ Optional time picker
- 🎨 Custom date format support
- 🗓 Correct Jalali leap year handling
- ⚡ Angular standalone component
- 📦 Lightweight package

---

# Installation

Install the package using npm:

```bash
npm install ngx-angular-datepicker
```

---

# Usage

Import the standalone component:

```ts
import { Component } from '@angular/core';
import { NgxDatePickerComponent, JalaliDate } from 'ngx-angular-datepicker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgxDatePickerComponent],
  template: `
    <ngx-date-picker [value]="selectedDate" (dateChange)="onDateChange($event)"> </ngx-date-picker>
  `,
})
export class AppComponent {
  selectedDate: JalaliDate = {
    year: 1405,
    month: 4,
    day: 20,
  };

  onDateChange(date: JalaliDate): void {
    console.log('Selected date:', date);
  }
}
```

---

# Basic Example

```html
<ngx-date-picker></ngx-date-picker>
```

If no value is provided, the component automatically uses today's Jalali date.

---

# Set Default Date

You can provide an initial selected date:

```html
<ngx-date-picker
  [value]="{
    year: 1405,
    month: 4,
    day: 20
  }"
>
</ngx-date-picker>
```

Output:

```ts
{
  year: 1405,
  month: 4,
  day: 20
}
```

---

# Enable Time Picker

Enable hour and minute selection:

```html
<ngx-date-picker [enableTime]="true"> </ngx-date-picker>
```

Output:

```ts
{
  year: 1405,
  month: 4,
  day: 20,
  hour: 14,
  minute: 30
}
```

---

# Custom Date Format

You can customize the displayed date format:

```html
<ngx-date-picker format="DD MMMM YYYY"> </ngx-date-picker>
```

Examples:

| Format         | Output        |
| -------------- | ------------- |
| `YYYY/MM/DD`   | ۱۴۰۵/۰۵/۲۰    |
| `DD-MM-YYYY`   | ۲۰-۰۵-۱۴۰۵    |
| `DD MMMM YYYY` | ۲۰ مرداد ۱۴۰۵ |
| `MMMM YYYY`    | مرداد ۱۴۰۵    |

Available tokens:

| Token | Description             |
| ----- | ----------------------- |
| YYYY  | Jalali year             |
| MM    | Numeric month           |
| DD    | Numeric day             |
| MMMM  | Full Persian month name |

---

# Events

## dateChange

Triggered when the user confirms the selected date.

Example:

```html
<ngx-date-picker (dateChange)="dateChanged($event)"> </ngx-date-picker>
```

```ts
dateChanged(date: JalaliDate): void {

  console.log(date);

}
```

---

# Configuration Options

| Option     | Type       | Default    | Description           |
| ---------- | ---------- | ---------- | --------------------- |
| value      | JalaliDate | undefined  | Initial selected date |
| enableTime | boolean    | false      | Enable time picker    |
| format     | string     | YYYY/MM/DD | Display date format   |

---

# Angular Compatibility

| Angular Version | Support |
| --------------- | ------- |
| Angular 20      | ✅      |
| Angular 19      | ✅      |
| Angular 18      | ✅      |

---

# Contributing

Contributions are welcome ❤️

If you find a bug, have an idea, or want to improve this project:

- Open an issue
- Submit a pull request
- Share your feedback

I would be happy to see developers from the Angular community contribute and help make this package better.

---

# Author

Created by **Araz Shamsaddinlouy**

Senior Front-End Engineer focused on:

- Angular
- React
- Next.js
- TypeScript

## Connect with me

LinkedIn:

https://linkedin.com/in/araz-shams

Portfolio:

https://arazshams.vercel.app

GitHub:

https://github.com/arazshamsaddinlouy

---

# License

MIT License
