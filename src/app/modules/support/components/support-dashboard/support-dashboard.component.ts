import { Component, OnInit, ViewChild } from '@angular/core';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { SupportService } from '../../services/support.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { SupportListComponent } from '../support-list/support-list.component';
import { Location } from '@angular/common';

@Component({
  selector: 'm-support-dashboard',
  templateUrl: './support-dashboard.component.html',
  styleUrl: './support-dashboard.component.scss',
})
export class SupportDashboardComponent extends Unsubscriber implements OnInit {
  @ViewChild('listComponent') listComponent!: SupportListComponent;

  tableCols!: any[];
  tableData!: any[];

  isVisible!: boolean;
  role: string = APP_ROLES[this._store.getRole()];

  constructor(
    private _store: StorageService,
    private _http: SupportService,
    private _toaster: MToasterService,
    private _location: Location
  ) {
    super();
  }

  ngOnInit() {
    if (this.role === 'admin') return this.getAllSupportQuires();
    this.isVisible = true;
  }

  getAllSupportQuires() {
    this.subscription.add(this._http.getSupportQuires().subscribe({
      next: (res: any) => {
        const configHeaders = res.data.header;
        const tableData = res.data.data;
        //table header
        configHeaders[configHeaders.length - 1].actions.forEach((action: any) => {
          const type = action.type;
          action.class = type == 'view' ? 'm-primary-color' : ''
          action.icon = type == 'view' ? 'pi pi-eye' : ''
          action.tooltip = type == "view" ? 'view' : ''
        });
        this.tableCols = configHeaders;
        this.tableData = tableData;
      }
    }));
  }

  submitQuery(event: any) {
    this.subscription.add(this._http.postSupportQuery(event).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.supportCreatedSuccessfully);
        this.isVisible = false;
      }
    })
    );
  }

  resolveQuery(payload: any) {
    this.subscription.add(this._http.resolveSupportQuery(payload).subscribe({
      next: () => {
        this.listComponent.visible = false;
        this.getAllSupportQuires();
        this._toaster.showSuccess(APP_MESSAGES.successMessage.supportQuerySubmitSuccessfully);
      }
    })
    );
  }

  closeDialog() {
    this._location.back();
  }
}
