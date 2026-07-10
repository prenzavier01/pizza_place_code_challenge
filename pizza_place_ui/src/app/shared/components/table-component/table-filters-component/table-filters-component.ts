import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { CleaveConstants } from '@core/constants';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-table-filters-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ...ngZorroModules
  ],
  templateUrl: './table-filters-component.html',
  styleUrl: './table-filters-component.scss',
})
export class TableFiltersComponent implements OnInit {
  datePipe = inject(DatePipe);
  @Input() type = '';
  @Input() options: any[] = [];

  @Output() onFilter = new EventEmitter<any>();

  filterValue = new FormControl();
  filterStringValue = '';
  datePickerValue = '';
  dateRangeValue = ''
  dateStartFilterValue = '';
  dateEndFilterValue = '';

  sampleValue = "sampleValue";
  isReadyInstance = false

  ngOnInit(): void {
    this.textFilterDebounce()
    this.isReadyInstance = true;
  }

  filter() {
    this.onFilter.emit(this.filterStringValue);
  }

  textFilterDebounce() {
    this.filterValue.valueChanges
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(value => {
        if (this.isReadyInstance) {
          this.onFilter.emit(value);
        }
      });
  }

  datePickerFilter() {
    this.onFilter.emit(this.datePipe.transform(this.datePickerValue, 'yyyy-MM-dd'));
  }

  dateEndRangeFilterChange(event: any) {
    this.onFilter.emit([this.datePipe.transform(event[0], 'yyyy-MM-dd'), this.datePipe.transform(event[1], 'yyyy-MM-dd')]);
  }

  clearDatePickerValue(event: any) {
    event.stopPropagation();
    event.preventDefault();
    this.datePickerValue = '';
    this.onFilter.emit(this.datePickerValue);
  }

  clearDate(event: any) {
    event.stopPropagation();
    event.preventDefault();
    this.dateStartFilterValue = '';
    this.dateEndFilterValue = '';

    this.onFilter.emit(['', ''])
  }
}
