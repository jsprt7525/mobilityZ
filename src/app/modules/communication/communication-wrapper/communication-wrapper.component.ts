import { Component } from '@angular/core';

@Component({
  selector: 'm-communication-wrapper',
  templateUrl: './communication-wrapper.component.html',
  styleUrl: './communication-wrapper.component.scss'
})
export class MCommunicationWrapperComponent {
  sidebarVisible: boolean = false;
  value!: string;
}
