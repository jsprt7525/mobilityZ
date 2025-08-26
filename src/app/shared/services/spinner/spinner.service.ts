import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  spinner = new Subject<boolean>();
  spinnerObservable$ = this.spinner.asObservable();

  constructor() { }

  show() {
    this.spinner.next(true);
  }

  hide() {
    this.spinner.next(false);
  }
}
