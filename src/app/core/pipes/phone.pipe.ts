import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phone',
  standalone: true
})
export class PhonePipe implements PipeTransform {

  transform(value: string): string | null {
    if (!value) {
      return null; // Handle empty or null values gracefully
    }

    // Remove non-numeric characters except for '+' (country code)
    const cleanedNumber = value.replace(/\D+/g, '');

    // Handle international numbers with '+' prefix
    const hasPlus = cleanedNumber.startsWith('+');
    let formattedNumber = cleanedNumber;

    // If length is less than 10 (US/Canada format), prepend '1' if necessary
    if (cleanedNumber.length < 10 && !hasPlus) {
      formattedNumber = '1' + formattedNumber;
    }

    // Format based on length (US/Canada or international)
    if (cleanedNumber.length === 10) {
      formattedNumber = `(${formattedNumber.slice(0, 3)}) ${formattedNumber.slice(3, 6)}-${formattedNumber.slice(6)}`;
    } else if (cleanedNumber.length > 10 && hasPlus) {
      const countryCode = formattedNumber.slice(0, formattedNumber.indexOf('-'));
      const remaining = formattedNumber.slice(countryCode.length + 1);
      formattedNumber = `(${countryCode}) ${remaining.slice(0, 3)}-${remaining.slice(3, 6)}-${remaining.slice(6)}`;
    } else {
      // Handle invalid or unsupported formats (optional: return original or error message)
      return value; // Or provide a custom error message
    }
    return formattedNumber;
  }

}
