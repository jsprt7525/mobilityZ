import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

@Component({
  selector: 'm-pain-points',
  templateUrl: './pain-points.component.html',
  styleUrl: './pain-points.component.scss'
})
export class MPainPointsComponent implements OnDestroy {
  @Output() selectedParts = new EventEmitter<string>();
  selectedBodyParts: any = [];

  constructor() { }

  bodyPainAreas: any[] = [       // Array to render the points
    {
      class: 'm-front-left-elbow',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Left elbow",
      map: 'Elbow'
    },
    {
      class: 'm-front-right-elbow',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Right elbow",
      map: 'Elbow'
    },
    {
      class: 'm-front-left-shoulder',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Left shoulder",
      map: 'Shoulder'
    },
    {
      class: 'm-front-right-shoulder',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Right shoulder",
      map: 'Shoulder'
    },
    {
      class: 'm-front-left-wrist',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Left wrist",
      map: 'Wrist'
    },
    {
      class: 'm-front-right-wrist',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Right wrist",
      map: 'Wrist'
    },
    {
      class: 'm-front-left-knee',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Left knee",
      map: 'Knee'
    },
    {
      class: 'm-front-right-knee',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Right knee",
      map: 'Knee'
    },
    {
      class: 'm-front-left-ankle',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Left ankle",
      map: 'Ankle'
    },
    {
      class: 'm-front-right-ankle',
      isActive: false,
      type: 'front',
      isHide: false,
      tooltip: "Right ankle",
      map: 'Ankle'
    }, 
    // {
    //   class: 'm-back-neck',
    //   isActive: false,
    //   type: 'back',
    //   isHide: false,
    //   tooltip: "Neck",
    //   map: 'Neck'
    // },
    {
      class: 'm-back-lower-back',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Back",
      map: 'Back'
    },
    {
      class: 'm-back-left-elbow',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Left elbow",
      map: 'Elbow'
    },
    {
      class: 'm-back-right-elbow',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Right elbow",
      map: 'Elbow'
    },
    {
      class: 'm-back-left-shoulder',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Left shoulder",
      map: 'Shoulder'
    },
    {
      class: 'm-back-right-shoulder',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Right shoulder",
      map: 'Shoulder'
    },
    {
      class: 'm-back-left-wrist',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Left wrist",
      map: 'Wrist'
    },
    {
      class: 'm-back-right-wrist',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Right wrist",
      map: 'Wrist'
    },
    {
      class: 'm-back-left-knee',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Left knee",
      map: 'Knee'
    },
    {
      class: 'm-back-right-knee',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Right knee",
      map: 'Knee'
    },
    {
      class: 'm-back-left-ankle',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Left ankle",
      map: 'Ankle'
    },
    {
      class: 'm-back-right-ankle',
      isActive: false,
      type: 'back',
      isHide: false,
      tooltip: "Right ankle",
      map: 'Ankle'
    },
  ];

  ngOnInit(): void {
  }

  highlightBodyPart(item: any): void {       // To highlight/ remove highlight on selection/deselection of points.
    item.isActive = !item.isActive;
    if (item.isActive) {
      this.selectedBodyParts.push(item);
    } else {
      let index = this.selectedBodyParts.findIndex((bodypart: any) => item.class == bodypart.class);
      this.selectedBodyParts.splice(index, 1)
    }
    this.selectedParts.emit(this.selectedBodyParts);
  }

  ngOnDestroy(): void {
  }
}
