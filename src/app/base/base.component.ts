import { Component } from '@angular/core';
import { MToasterService } from '../shared/services/toaster/toaster.service';

@Component({
  selector: 'm-base',
  template: `
    <router-outlet></router-outlet>
    <p-toast key="toaster" [position]="getPosition()"></p-toast>
  `,
  styles: ``
})
export class MBaseComponent {
  constructor(private _toaster: MToasterService) { }

  getPosition() {
    return this._toaster.config.position as any;
  }
}
