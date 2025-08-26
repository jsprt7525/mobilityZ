import { Component } from '@angular/core';

@Component({
  selector: 'm-call-rating',
  templateUrl: './call-rating.component.html',
  styleUrl: './call-rating.component.scss'
})
export class MCallRatingComponent {
  ratingValue: number = 2.5;
}