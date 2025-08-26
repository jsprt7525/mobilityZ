import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'm-review',
  templateUrl: './review.component.html',
  styleUrl: './review.component.scss'
})
export class ReviewComponent {
  @Input() sidebarVisible: boolean = false;
  @Output() onHide = new EventEmitter();
  @Input() getDoctorReview:any



  onHideSidebar() {
    this.onHide.emit(false);
  }

}
