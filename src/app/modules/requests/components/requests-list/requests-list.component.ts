import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { TabView } from 'primeng/tabview';
import { CapitalcasePipe } from '../../../../core/pipes/capitalcase.pipe';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { RequestsApiService } from '../../services/requests-api.service';

@Component({
    selector: 'm-requests-list',
    templateUrl: './requests-list.component.html',
    styleUrl: './requests-list.component.scss'
})
export class MRequestsListComponent {
    @ViewChild(TabView) tabView!: TabView;
    tableData!: any[]
    tableCols!: any[]
    protected isAdmin: boolean = APP_ROLES[this._store.getRole()] === 'admin';
    activeIndex: number = this._store.get(StorageKeys.activeScreen) || 0;
    ref: DynamicDialogRef | undefined;

    constructor(
        private _store: StorageService,
        private _http: RequestsApiService,
        private _router: Router,
        private _commonService: CommonService,
        private _capitalCase: CapitalcasePipe
    ) { }


    ngAfterViewInit(): void {
        this.onTabChange({ index: this.activeIndex });
    }

    onTabChange(event: any) {
        const currentTab = this.tabView.tabs[event.index].header;
        this._store.save(StorageKeys.activeScreen, event.index)
        this._gettableData(currentTab);
    }

    _gettableData(requestType: string) {
        const type = requestType == 'All Requests' ? 'all' : requestType === `Employer's Requests` ? 'employer' : requestType === `Provider's Requests` ? 'provider' : 'unapproved'
        this.getAllRequests(type);
    }

    getAllRequests(requestType: string) {
        this._http.getAllRequests(requestType).subscribe({
            next: (res: any) => {
                const configHeaders = res.data.configs;
                let tableData = res.data.data;
                //table header
                configHeaders[configHeaders.length - 1].actions.forEach((action: any) => {
                    const type = action.type;
                    action.class = type == 'view' ? 'm-primary-color' : ''
                    action.icon = type == 'view' ? 'pi pi-eye' : ''
                    action.tooltip = type == 'view' ? 'View' : ''
                });
                this.tableCols = configHeaders;
                //table data
                this.tableData = tableData.map((data: any) => {
                    data.gender = this._commonService.fetchGender(data?.gender);
                    data.name = this._capitalCase.transform(data.name);
                    data.type = this._capitalCase.transform(data.type)
                    data.created_at = moment(data.created_at).format('MM-DD-YYYY');
                    return data;
                });
            }
        })
    }

    onColumnClick(event: any) {
        const id = event.rowData.id;
        const dataKey = event.dataKey;
        if (dataKey.type == 'view' || dataKey.type === 'link') {
            this._router.navigate(['main/requests/requestersDetail'], { state: { id: id } });
        }
    }
}