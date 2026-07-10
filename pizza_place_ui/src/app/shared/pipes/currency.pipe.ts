import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyPipe'
})
export class CurrencyPipe implements PipeTransform {

  transform(value: any, pesoSign?: boolean): unknown {
    if (typeof value == 'string'){
      value = parseFloat(value);
    }
    return this.round(value, 2, pesoSign);
  }

  private round(value: any, exp: number, pesoSign?: boolean) {
    if (typeof exp === 'undefined' || +exp === 0)
      return Math.round(value);
  
    value = +value;
    exp = +exp;
  
    if (isNaN(value) || !(typeof exp === 'number' && exp % 1 === 0))
      return '-';
  
    // Shift
    value = value.toString().split('e');
    value = Math.round(+(value[0] + 'e' + (value[1] ? (+value[1] + exp) : exp)));
  
    // Shift back
    value = value.toString().split('e');
    const newValue = +(value[0] + 'e' + (value[1] ? (+value[1] - exp) : -exp))
    let valueStr = (pesoSign ? '₱ ' : '') + newValue.toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
    if (valueStr.includes('-')){
      valueStr = '- ' + valueStr.replace('-','');
    }
    return valueStr;
  }
}
