import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { MPatientsApiService } from '../../services/patients-api.service';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'm-patients-list',
  templateUrl: './patients-list.component.html',
  styleUrl: './patients-list.component.scss'
})
export class PatientsListComponent implements OnInit {
  tableCols!: any[];
  tableData!: any[];
  userData: any;
  documentData!: any;

  constructor(
    private _http: MPatientsApiService,
    private _router: Router,
    private _commonService: CommonService,
    private _store: StorageService,
    private _confirmation: ConfirmationService,
  ) { }

  ngOnInit(): void {
    this.userData = this._store.getUserData();
    this.getAllPatients();
  }

  //Common function to fetch all the patient and dedicated doctor's patients
  getAllPatients() {
    this._http[APP_ROLES[this.userData.role] === 'doctor' ? 'getMyPatients' : 'getAllPatient']().subscribe({
      next: (res: any) => {
        const configHeaders = res.data.configs;
        const tableData = res.data.data;

        //table header
        configHeaders.forEach((column: any) => {
          if (column.header === 'View' || column.header === 'Records') {
            column.actions.forEach((action: any) => {
              const type = action.type;
              action.class = type === 'view' ? 'm-primary-color' :
                type === 'prescription' ? 'm-prescription-action m-record-action' :
                  type === 'documents' ? 'm-document-action m-record-action' :
                    type === 'assessments' ? 'm-assessments-action m-record-action' :
                      type === 'screen2' ? 'm-screen-action m-record-action' :
                        type === 'injury-report' ? 'm-injury-action m-record-action' :
                          'm-surgery-action m-record-action';

              action.icon = type === 'view' ? 'pi pi-eye' :
                type === 'prescription' ? 'pi pi-plus-circle' :
                  type === 'documents' ? 'pi pi-folder' :
                    type === 'assessments' ? 'pi pi-user' :
                      type === 'screen2' ? 'pi pi-user-plus' :
                        type === 'injury-report' ? 'pi pi-book' :
                          'pi pi-plus';

              action.tooltip = type === 'view' ? 'View' :
                type === 'prescription' ? 'Prescription' :
                  type === 'documents' ? 'Documents' :
                    type === 'assessments' ? 'screen 1' :
                      type === 'screen2' ? 'Screen 2' :
                        type === 'injury-report' ? 'MZ Injury Report' :
                          'Surgery';
            });
          }
        });

        // Update the action classes based on table data  
        this.tableData = tableData.map((data: any) => {
          data.gender = this._commonService.fetchGender(data?.gender);
          // configHeaders.forEach((column: any) => {
          //   if (column.header === 'Records' || column.header === 'View') {
          //     column.actions.forEach((action: any) => {
          //       const type = action.type;
          //       if (type === 'screen2' && data.screen2 === false) {
          //         action.class += ' m-disabled-action';
          //       }
          //     });
          //   }
          // });
          return data;
        });

        this.tableCols = configHeaders;
      }
    });
  }


  onColumnClick(event: any) {
    const action = event.dataKey.type;
    const userId = event.rowData.userId;
    if (action === 'prescription') this.documentData = { actionType: action, id: userId, isPrescription: true }
    else if (action === 'documents' || action === 'assessments') this.documentData = { actionType: action, id: userId }
    else if (action === 'screen2') this.documentData = { actionType: action, id: userId }
    else if (action === 'surgery' && this.userData.role === 30010) this.onSurgeryClick(event);
    else if (action === 'injury-report') this._router.navigate(['main/patient/consultationDetail'], { state: { userId: userId, isInjuryReport : true} });
    else if (action === 'view' || action === 'link') this._router.navigate(['main/patient/patientsDetail'], { state: { userId: userId } });
  }

  onSurgeryClick(event: any) {  
    const surgeryStatus = event.rowData.surgery
    let message = ''
    if (surgeryStatus) message = 'Do you want to disable surgery status for this patient?'
    else message = 'Do you want to enable surgery status for this patient?'
    this._confirmation.confirm({
      message: message,
      header: 'Surgery Status',
      acceptButtonStyleClass: 'p-button-danger p-button-text',
      rejectButtonStyleClass: 'p-button-text m-primary-color ',
      acceptIcon: 'none',
      rejectIcon: 'none',
      accept: () => {
        const payload = {
          patient_id: event.rowData.userId,
          status: !surgeryStatus
        }
        this._http.getSurgeryStatus(payload).subscribe({
          next: (res: any) => {
            this.getAllPatients();
          }
        })
      }
    });
  }

  hideTable() {
    this.documentData = null;
  }
}

