import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../../services/spinner/spinner.service';

@Component({
  selector: 'm-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss']
})
export class SpinnerComponent implements OnInit {

  showSpinner: boolean = false;

  constructor(private _spinner: SpinnerService) { }

  ngOnInit(): void {
    this._spinner.spinnerObservable$.subscribe({
      next: (result: boolean) => {
        this.showSpinner = !!result;
      },
      error: (error: any) => {
        console.error('Error in subscription for loader ' + error);
        this.showSpinner = false;
      }
    });
  }

}
