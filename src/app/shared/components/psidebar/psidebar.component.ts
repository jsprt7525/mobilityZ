import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface SidebarContent {
  content: Component | string; // Allow for component or string content
}

@Component({
  selector: 'm-psidebar',
  templateUrl: './psidebar.component.html',
  styleUrl: './psidebar.component.scss',
})
export class MPsidebarComponent {
  @Input() sidebarVisible!: boolean;
  @Output() onHide = new EventEmitter<boolean>();
  @Input() isEscape: boolean = false;
  onHideSidebar() {
    this.onHide.emit(false);
  }
}
