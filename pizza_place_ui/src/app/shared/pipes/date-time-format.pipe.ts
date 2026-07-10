import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateTimeFormat'
})
export class DateTimeFormatPipe implements PipeTransform {

  constructor(
    private datePipe: DatePipe
  ) {}

  transform(value: string): unknown {
    let dateValue = new Date(value);
    let dateToday = new Date();
    let formatDate = this.datePipe.transform(dateValue, 'MMM dd, yyyy');
    let dateDiff = this.getDataDiff(dateValue, dateToday);
    if (dateDiff.day >= 2){
      formatDate = this.datePipe.transform(dateValue, 'MMM dd, yyyy hh:mm a');
    }
    else if (dateDiff.day == 1){
      formatDate = 'Yesterday';
    }
    else if (dateDiff.hour > 0){
      formatDate = dateDiff.hour + (dateDiff.hour > 1 ? ' hours ago':' hour ago');
    }
    else if (dateDiff.minute > 0){
      formatDate = dateDiff.minute + (dateDiff.minute > 1 ? ' minutes ago':' minute ago');
    }
    else if (dateDiff.second > 0){
      formatDate = dateDiff.second + (dateDiff.second > 1 ? ' seconds ago':' second ago');
    }
    else {
      formatDate = this.datePipe.transform(dateValue, 'MMM dd, yyyy');
    }
    return formatDate;
  }

  private getDataDiff(startDate: Date, endDate: Date) {
    var diff = endDate.getTime() - startDate.getTime();
    var days = Math.floor(diff / (60 * 60 * 24 * 1000));
    var hours = Math.floor(diff / (60 * 60 * 1000)) - (days * 24);
    var minutes = Math.floor(diff / (60 * 1000)) - ((days * 24 * 60) + (hours * 60));
    var seconds = Math.floor(diff / 1000) - ((days * 24 * 60 * 60) + (hours * 60 * 60) + (minutes * 60));
    return { day: days, hour: hours, minute: minutes, second: seconds };
  }
}
