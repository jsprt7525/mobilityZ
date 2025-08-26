import { Injectable } from '@angular/core';
import moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class AppointmentsHelperService {
  constructor() { }

  //convert to date in unix
  dateConvertUnix(date: string) {
    const unixFormat = moment(date, 'YYYY.MM.DD').unix();
    return unixFormat.toString();
  }

  //convert to unix in date
  unixConvertDate(unix: string) {
    const dateFormat = moment.unix(Number(unix)).format('YYYY-MM-DD');
    return dateFormat;
  }

    //convert to unix in date with mm-dd-yyyy format
    unixConvertDateFormat(unix: string) {
      const dateFormat = moment.unix(Number(unix)).format('MM-DD-YYYY');
      return dateFormat;
    }

  //convert to time in unix
  timeConvertUnix(time: string, date: string) {
    const dateTime = moment(`${date} ${time}`, 'YYYY-MM-DD HH:mm A');
    const unixFormat = moment(dateTime, 'YYYY-MM-DD HH:mm A').subtract(moment.parseZone(time, 'YYYY-MM-DD HH:mm A').utcOffset(), 'minutes').unix(); //convert to time in unix
    return unixFormat.toString();
  }

  //convert to unix in time
  unixConvertTime(unix: string) {
    const time = moment.unix(Number(unix) / 1000);
    const timeFormat = time.format('hh:mm A');
    return timeFormat;
  }
}
