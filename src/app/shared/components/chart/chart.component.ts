import { Component, Input } from '@angular/core';

@Component({
  selector: 'm-chart',
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})
export class MChartComponent {
@Input() data: any
@Input() options: any
@Input() type: any
@Input() height: any
}
