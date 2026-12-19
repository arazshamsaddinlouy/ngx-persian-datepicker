<div align="center">

# 📅 ngx-angular-datepicker

### A modern Jalali (Shamsi) datepicker for Angular

**Persian calendar · RTL · Persian numerals · Angular Forms · Optional time selection**

[**Source code**](https://github.com/arazshamsaddinlouy/ngx-persian-datepicker) · [**npm package**](https://www.npmjs.com/package/ngx-angular-datepicker) · [**Report an issue**](https://github.com/arazshamsaddinlouy/ngx-persian-datepicker/issues)

</div>

---

## Overview

`ngx-angular-datepicker` is an Angular date selection component focused on applications that work with the **Persian (Jalali/Shamsi) calendar**.

It supports right-to-left interfaces, Persian digit formatting, date restrictions, optional time selection, and integration with Angular forms. The code lives in the [**ngx-persian-datepicker** repository](https://github.com/arazshamsaddinlouy/ngx-persian-datepicker); the **npm/import name is `ngx-angular-datepicker`**.

> **Naming:** `ngx-persian-datepicker` = GitHub repository/workspace name. `ngx-angular-datepicker` = package name used by the current public documentation. These names do not need to match; use the package name in installation commands and TypeScript imports.

## Features

- **Jalali calendar:** Persian months and date selection, including leap-year handling.
- **RTL support:** Layout tailored to right-to-left interfaces.
- **Persian numerals:** Display dates using Persian digits.
- **Month/year navigation:** Fast access to different months and years.
- **Optional time picker:** Enable hours and minutes when needed.
- **Date formatting:** Configurable formats including numeric dates and Persian month names.
- **Date limits:** Minimum and maximum allowed dates.
- **Disabled dates:** Prevent selection of specific dates.
- **Angular integration:** Standalone component and `NgModule` usage, with Reactive Forms / `ControlValueAccessor` support.

## Installation

Install the **package**, not the GitHub repository name:

```bash
npm install ngx-angular-datepicker
```

> Check the [npm package page](https://www.npmjs.com/package/ngx-angular-datepicker) for the currently published version and Angular peer-dependency requirements before upgrading. This repository's root workspace currently uses Angular 20; compatibility with older Angular versions is not independently verified here.

## Quick start — standalone Angular component

```ts
import { Component } from '@angular/core';
import { NgxDatePickerComponent, JalaliDate } from 'ngx-angular-datepicker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgxDatePickerComponent],
  template: `
    <ngx-date-picker
      [value]="selectedDate"
      (dateChange)="onDateChange($event)"
    />
  `,
})
export class AppComponent {
  selectedDate: JalaliDate = { year: 1405, month: 4, day: 20 };

  onDateChange(date: JalaliDate): void {
    this.selectedDate = date;
  }
}
```

This example follows the public API documented by the project. The date value is a structured Jalali date rather than a native JavaScript `Date`.

## Usage examples

### Reactive Forms

Import `ReactiveFormsModule` wherever the component is used:

```ts
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { NgxDatePickerComponent, JalaliDate } from 'ngx-angular-datepicker';

@Component({
  selector: 'app-birth-date',
  standalone: true,
  imports: [ReactiveFormsModule, NgxDatePickerComponent],
  template: `<ngx-date-picker [formControl]="birthDate" />`,
})
export class BirthDateComponent {
  birthDate = new FormControl<JalaliDate | null>({
    year: 1405,
    month: 4,
    day: 20,
  });
}
```

### Enable time selection

```html
<ngx-date-picker [enableTime]="true" />
```

When time selection is enabled, the selected value may include optional `hour` and `minute` fields.

### Date formatting

```html
<ngx-date-picker format="YYYY/MM/DD" />
<ngx-date-picker format="DD MMMM YYYY" />
```

| Token | Meaning |
| --- | --- |
| `YYYY` | Jalali year |
| `MM` | Numeric month |
| `DD` | Day of month |
| `MMMM` | Persian month name |

### Restrict and disable dates

```ts
import type { JalaliDate } from 'ngx-angular-datepicker';

minDate: JalaliDate = { year: 1405, month: 1, day: 1 };
maxDate: JalaliDate = { year: 1405, month: 12, day: 29 };
disabledDates: JalaliDate[] = [
  { year: 1405, month: 4, day: 10 },
  { year: 1405, month: 4, day: 11 },
];
```

```html
<ngx-date-picker
  [minDate]="minDate"
  [maxDate]="maxDate"
  [disabledDates]="disabledDates"
  placeholder="تاریخ تولد"
/>
```

### Disabled state

```html
<ngx-date-picker [disabled]="true" />
```

### Using NgModule

For module-based Angular applications, the existing project documentation describes the following API:

```ts
import { NgModule } from '@angular/core';
import { NgxAngularDatepickerModule } from 'ngx-angular-datepicker';

@NgModule({
  imports: [NgxAngularDatepickerModule],
})
export class AppModule {}
```

## Public API

### `JalaliDate`

```ts
export interface JalaliDate {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
}
```

### Component inputs and output

| Name | Type | Purpose |
| --- | --- | --- |
| `value` | `JalaliDate` | Initial/controlled date value |
| `placeholder` | `string` | Placeholder displayed in the input |
| `enableTime` | `boolean` | Enable time selection |
| `format` | `string` | Display date format |
| `minDate` | `JalaliDate` | Earliest selectable date |
| `maxDate` | `JalaliDate` | Latest selectable date |
| `disabledDates` | `JalaliDate[]` | List of unselectable dates |
| `disabled` | `boolean` | Disable the control |
| `dateChange` | Event | Receive a newly selected `JalaliDate` |

These options are based on the library's existing documented API. Check the specific release you install when integrating with production software.

## Repository structure and development

This is an **Angular workspace**. The root `package.json` is private and contains build/test tooling; the reusable library lives under `projects/`.

```bash
# Clone the source
 git clone https://github.com/arazshamsaddinlouy/ngx-persian-datepicker.git
 cd ngx-persian-datepicker

# Install project dependencies
 npm ci

# Run an Angular build
 npm run build

# Run the project's tests (requires a supported browser/test environment)
 npm run test
```

The workspace currently declares Angular 20 and uses `jalaali-js` for Jalali date calculations. Run tests and the build locally before publishing a package update.

## Contributions

Issues, bug reports and pull requests are welcome. Useful contributions include accessibility improvements, keyboard navigation, Angular compatibility tests, new date-format scenarios and visual examples.

1. Open an issue to describe a problem or proposal.
2. Create a branch and implement the change.
3. Include tests where applicable.
4. Submit a pull request with a clear description and screenshots if the UI changed.

## Maintainer

**Araz Shamsaddinlouy** — Senior Frontend Engineer

[Portfolio](https://arazshams.vercel.app) · [LinkedIn](https://www.linkedin.com/in/araz-shams/) · [GitHub](https://github.com/arazshamsaddinlouy)

---

> **License:** See the repository/package's actual license metadata and `LICENSE` file before reusing the code. A license statement in a README alone is not a substitute for a license file.
