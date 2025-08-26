import { Component } from '@angular/core';

@Component({
  selector: 'app-authentication',
  standalone: false,
  template: `
    <m-auth-header></m-auth-header>
    <router-outlet (activate)="onActivate($event)"></router-outlet>
    <m-auth-footer></m-auth-footer>
  `,
  styles: ``
})
export class MAuthenticationComponent {
  constructor(){
  }

  onActivate(event:any) {          //To navigate to top when router changes.
    window.scroll({ 
            top: 0, 
            left: 0, 
            behavior: 'smooth' 
     });
 }
}
