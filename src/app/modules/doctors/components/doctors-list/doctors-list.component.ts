import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from 'primeng/dynamicdialog';
import { TabView } from 'primeng/tabview';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { MInputDialog } from '../../../../shared/components/input-dialog/input-dialog.component';
import { DoctorsApiService } from '../../services/doctors-api.service';

@Component({
    selector: 'm-doctors-list',
    templateUrl: './doctors-list.component.html',
    styleUrl: './doctors-list.component.scss'
})
export class DoctorsListComponent implements OnInit {
    @ViewChild(TabView) tabView!: TabView;
    tableData!: any[]
    tableCols!: any[]
    protected isAdmin: boolean = APP_ROLES[this._store.getRole()] === 'admin';
    activeIndex: number = this._store.get(StorageKeys.activeScreen) || 0;
    ref!: import("primeng/dynamicdialog").DynamicDialogRef<MInputDialog>;

    constructor(
        private _store: StorageService,
        private _http: DoctorsApiService,
        private _router: Router,
        private _commonService: CommonService,
        private _dialogService: DialogService,
    ) { }

    ngOnInit(): void {
        this.getAllDoctors()
    }

    getAllDoctors() {
        this._http.getAllDoctors().subscribe({
            next: (res: any) => {
                const configHeaders = res.data.configs;
                const tableData = res.data.data;
                //table header
                configHeaders[configHeaders.length - 1].actions.forEach((action: any) => {
                    const type = action.type;
                    action.class = type == 'view' ? 'm-primary-color' : ''
                    action.icon = type == 'view' ? 'pi pi-eye' : ''
                     action.tooltip = type == "view" ? 'View' : ''
                });
                this.tableCols = configHeaders;
                //table data
                this.tableData = tableData.map((data: any) => {
                    data.gender = this._commonService.fetchGender(data?.gender);
                    return data;
                });
            }
        })
    }

    onColumnClick(event: any) {
        const id = event.rowData.userId;
        const dataKey = event.dataKey;
        if (dataKey.type === 'view' || dataKey.type === 'link') {
            this._router.navigate(['main/doctor/doctorsDetail'], { state: { userId: id } });
        }
    }
}
