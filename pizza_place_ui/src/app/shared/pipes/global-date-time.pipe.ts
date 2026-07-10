// import { DatePipe } from '@angular/common';
// import { Pipe, PipeTransform } from '@angular/core';
// import { AppService } from '@core/services';

// @Pipe({
//   name: 'globalDateTime'
// })
// export class GlobalDateTimePipe implements PipeTransform {

//   constructor(
//     private datePipe: DatePipe,
//     private service: AppService
//   ) {
//   }

//   transform(value: string, dateformat?: string, timeformat?: string): unknown {
//     let dateFormat = "MMM dd, YYYY"
//     let timeFormat = "hh:mma"
//     let timeZone = '+8';

//     if (value){
//       const checkNoTime = value.split(" ").length == 1;
      
//       if (dateformat){
//         if (dateformat == 'Short'){
//           dateFormat = "M/d/yy"
//         }
//         else if (dateformat == 'Medium'){
//           dateFormat = "MMM d, y"
//         }
//         else if (dateformat == 'Long'){
//           dateFormat = "MMMM d, y"
//         }
//         else if (dateformat == 'Full'){
//           dateFormat = "EEEE, MMMM d, y"
//         }
//       }    
  
//       if (checkNoTime){
//         timeFormat = '';
//       }
//       else{
//         if (timeformat == '12'){
//           timeFormat = "hh:mm a";
//         }
//         else{
//           timeFormat = "HH:mm";
//         }
//       }
//     }

//     if (!value || (typeof value === 'string' && value === '-')) {
//       return '-';
//     }
//     else {
//       let date = new Date(value);
//       return this.datePipe.transform(date, dateFormat + ' ' + timeFormat, timeZone);
//     }
//   }



// }
