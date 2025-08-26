import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DocumentApiService } from '../../../modules/documents/services/document-api.service';

interface PaginatorOptions {
  showTemplateMessage?: boolean;
  templateMessage?: string;
  rowsPerPage?: number;
  rowsPerPageOptions?: Array<number>;
}

interface TableConfig {
  dataKey: string;
  header: string;
  sort?: boolean;
  filter?: boolean;
  icon?: string,
  tooltip?: string
}

@Component({
  selector: 'm-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class MTableComponent implements OnInit {
  @Input() data!: any[]
  @Input() configs: TableConfig[] = [];

  // Pagination settings
  @Input() paginator: boolean = false;
  @Input() paginatorOptions!: PaginatorOptions;

  @Output() sort = new EventEmitter();
  @Output() rowClick = new EventEmitter();
  @Output() columnClick = new EventEmitter();
  @Output() onDelete = new EventEmitter();

  constructor(private _http: DocumentApiService) { }
  ngOnInit() {
    this.paginator = false;
    this.paginatorOptions = {
      rowsPerPage: 2,
      showTemplateMessage: true,
      templateMessage: 'Showing {first} to {last} of {totalRecords} entries',
      rowsPerPageOptions: [5, 10, 15, 20],
    };
  }

  onSort(event: any) {
    this.sort.emit(event);
  }

  onRowClick(rowData: any) {
    this.rowClick.emit(rowData);
  }

  onColumnClick(rowData: any, dataKey: any) {
    this.columnClick.emit({ rowData, dataKey });
  }

  pageChange($event: any) {
  }
}
