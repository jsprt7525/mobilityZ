import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalcase'
})
export class CapitalcasePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    if (!value || typeof value != 'string') return value;

    const strArr = value.split(' ');
    if (strArr.length == 1) return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      
    let resultArr: string[] = [];
    strArr.forEach((section: string) => resultArr.push(section.charAt(0).toUpperCase() + section.slice(1).toLowerCase()));
    return resultArr.join(' ');
  }
}
