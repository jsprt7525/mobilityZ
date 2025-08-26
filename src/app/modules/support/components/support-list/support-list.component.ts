import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'm-support-list',
  templateUrl: './support-list.component.html',
  styleUrl: './support-list.component.scss'
})
export class SupportListComponent {
  @Input() tableCols!: any[];
  @Input() tableData!: any[];
  @Output() resolveQuery = new EventEmitter();
  visible!: boolean;
  queryInfo: any;

  onColumnClick(event: any) {
    this.queryInfo = event?.rowData;
    this.visible = true;
  }

  resolve() {
    let payload = {
      id: this.queryInfo?.id,
      status: "Completed"
    }
    this.resolveQuery.emit(payload);
  }
  
}

