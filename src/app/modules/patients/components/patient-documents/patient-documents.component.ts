import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { CONSTANTS } from '../../../../core/utils/app-constants';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { AppointmentsHelperService } from '../../../appointments/services/appointments-helper/appointments-helper.service';
import { MPatientsApiService } from '../../services/patients-api.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';

@Component({
  selector: 'm-patient-documents',
  templateUrl: './patient-documents.component.html',
  styleUrl: './patient-documents.component.scss'
})
export class MPatientDocumentsComponent extends Unsubscriber implements OnInit {
  tableCols!: any[];
  tableData!: any[];
  sidebarVisible: boolean = false;
  assessments!: any;
  visible: boolean = false;
  report!: string;
  screenType: string = '';
  notes!: any[];
  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = ".pdf, .jpg, .png, .doc";
  patientId!: string
  @Input() documentData: any;
  @Output() hideTable = new EventEmitter();
  action!: string;
  isPrescription: boolean = false;
  role = APP_ROLES[this._store.getRole()];

  constructor(private _http: MPatientsApiService, private _helper: AppointmentsHelperService, private _router: Router, private _toaster: MToasterService, private _store: StorageService) {
    super();
  }

  ngOnInit(): void {
    const { actionType, id, isPrescription } = this.documentData;
    this.patientId = id;
    this.action = actionType;
    this.isPrescription = isPrescription;
    this.getTableData(actionType, id);
  }

  onBack() {
    this.hideTable.emit();
  }

  onUploadPrescription(payload: any) {
    this.subscription.add(
      this._http.uploadPrescription(this.patientId, payload).subscribe({
        next: (res: any) => {
          this._toaster.showSuccess(APP_MESSAGES.successMessage.prescriptionUploadedSuccessfully);
        },
        complete: () => {
          this.getTableData(this.action, this.patientId);
        }
      })
    );

  }

  getTableData(actionType: string, userId: string) {
    this.tableCols = [];
    this.tableData = [];

    this._http[
      actionType === 'prescription' ? 'getPrescription' : actionType === 'injury-report' ? 'getInjuryReport' : actionType === 'documents' ? 'getPatientDocuments' : actionType === 'injury' ? 'getInjuryScanRecords' :
        actionType === 'consents' ? 'getPatientConsents' : (actionType === 'screen2' || actionType === 'consult') ? 'getPatientConsultations' : 'getPatientAssessments'](userId).subscribe({
          next: (res: any) => {
            const tableHeader = res.data.configs;
            const tableData = res.data.data;
            //Table Header
            tableHeader.forEach((column: any) => {
              if (column.header === 'View' || column.header === 'Report' || column.header === 'Action') {
                column.actions.forEach((action: any) => {
                  const type = action.type;
                  action.class = type === 'view' || 'show' ? 'm-primary-color' : ''
                  action.icon = type === 'view' ? 'pi pi-eye' :
                    type === 'show' ? 'pi pi-book' :
                      type === 'download' ? 'pi pi-download' : '';
                  action.tooltip = type === 'view' ? 'View' :
                    type === 'show' ? 'View Report' :
                      type === 'download' ? 'Download' : '';
                });
              }
            });

            this.tableCols = tableHeader;

            //table data
            tableData.forEach((row: any) => {
              if (row.created_at) row.created_at = moment(row.created_at).format('MM-DD-YYYY');
              if (row.when_hurt) row.when_hurt = moment(row.created_at).format('MM-DD-YYYY');
              if (row.date) row.date = this._helper.unixConvertDateFormat(row.date);
              if (row.start_time) row.start_time = this._helper.unixConvertTime(row.start_time);
              if (row.end_time) row.end_time = this._helper.unixConvertTime(row.end_time);
            });
            this.tableData = tableData;
          }
        });
  }

  onColumnClick(event: any) {
    const type = event.dataKey.type;
    const rowData = event.rowData;
    const { actionType, id } = this.documentData;
    if (actionType === 'prescription' && (type === 'view')) this.viewPrescription(rowData?.prescriptionUrl);
    else if (actionType === 'prescription' && (type === 'download')) this.downloadPrescription(rowData?.downloadUrl);
    else if (actionType === 'consents' && (type === 'view' || type === 'link')) this.pdfOpen(rowData?.url);
    else if (actionType === 'documents' && (type === 'view' || type === 'link')) this.documentView(rowData.id, id);
    else if (actionType === 'assessments' && (type === 'view' || type === 'link')) this.onAssessmentClick(rowData.id, rowData);
    else if (actionType === 'assessments' && type === 'show') this.showDialog(rowData.injuryReport);
    else if ((actionType === 'screen2' || actionType === 'consult') && type === 'view') this.getConsultationDetail(rowData.id);
  }

  showDialog(report: any) {
    if (report == null) this.report = 'No record found'
    this.visible = true;
    this.report = report.report;
  }

  documentView(documentId: string, userId: string) {
    this._http.viewDocument(documentId, userId).subscribe({
      next: (res: any) => {
        const url = res.data?.url;
        this.pdfOpen(url);
      },
    });
  }

  downloadPrescription(url: string) {
    // Fetch the file from the URL
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
        // Create a new object URL from the blob
        const blobUrl = window.URL.createObjectURL(blob);
        const anchor: any = document.createElement('a');
        anchor.href = blobUrl;
        anchor.download = 'Prescription' // Optional: Set a default filename
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch(error => {
        console.error('Error downloading the file:', error);
      });
  }

  viewPrescription(url: string) {
    window.open(url, '_blank')
  }

  onAssessmentClick(event: any, data: any) {
    const rowData = data;
    this.screenType = rowData.type
    if (this.screenType == 'Screen 1')
      this.subscription.add(this._http.getAssessmentInfo(event).subscribe({
        next: (res: any) => {
          this.assessments = res.data;
          this.sidebarVisible = true;
        }
      }));
    else {
      this.notes = rowData
      this.sidebarVisible = true
    }
  }

  pdfOpen(url: string) {
    window.open(url, '_blank');
  }

  getConsultationDetail(appointmentId: string) {
    this._router.navigate(['main/patient/consultationDetail'], { state: { appointmentId: appointmentId } });
  }


}
