import { AfterViewInit, Component, ViewChild } from '@angular/core';
import moment from 'moment';
import { ConfirmationService } from 'primeng/api';
import { TabView } from 'primeng/tabview';
import { StorageService } from '../../../core/services/storage/storage.service';
import { CONSTANTS } from '../../../core/utils/app-constants';
import { APP_MESSAGES } from '../../../core/utils/app-messages';
import { APP_ROLES } from '../../../core/utils/app-roles';
import { StorageKeys } from '../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../core/utils/unsubscriber';
import { MToasterService } from '../../../shared/services/toaster/toaster.service';
import { DocumentApiService } from '../services/document-api.service';

@Component({
  selector: 'm-document-list',
  templateUrl: './document-list.component.html',
  styleUrl: './document-list.component.scss',
})
export class MDocumentListComponent extends Unsubscriber implements AfterViewInit {
  @ViewChild(TabView) tabView!: TabView;

  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = CONSTANTS.acceptedFiles;
  activeIndex: number = this._store.get(StorageKeys.activeScreen) || 0;
  tableCols!: any[];
  tableData!: any[];
  screenType: string = '';
  sidebarVisible: boolean = false;
  assessments!: any;
  hideUploader: boolean = true;
  hideButton: boolean = true;
  notes: any[] = [];
  report: string = '';
  visible: boolean = false;
  role = APP_ROLES[this._store.getRole()]
  userData = this._store.getUserData()
  constructor(
    private _http: DocumentApiService,
    private _toaster: MToasterService,
    private _confirmation: ConfirmationService,
    private _store: StorageService,
  ) {
    super();
  }

  ngAfterViewInit(): void {
    this.onTabChange({ index: this.activeIndex });
  }

  //on tab click
  onTabChange(event: any) {
    const currentTab = this.tabView.tabs[event.index].header;
    this._store.save(StorageKeys.activeScreen, event.index);
    this.hideUploader = currentTab != 'Documents';
    this.hideButton = currentTab != 'Screen 1'
    switch (currentTab) {
      case 'Documents':
        this.getDocuments();
        break;
      case 'Screen 1':
        this.getAssessments();
        break;
      case 'Past Consents':
        this.getConsents();
        break;
      case 'Screen 2':
        this.doctorNotes();
        break;
      case 'Prescription':
        this.getPrescriptions()
        break;
    }
  }
  tableHeader: any
  // get all assessments
  getAssessments() {
    this.tableData = [];
    this.tableCols = [];
    this.subscription.add(this._http.getAssessments().subscribe({
      next: (res: any) => {
        this.tableHeader = res.data.configs;
        if (this.role === 'patient') {
          this.tableHeader = this.tableHeader.filter((column: any) => column.dataKey !== 'report');
        }
        const tableData = res.data.data;
        //table header
        this.tableHeader.forEach((column: any, index: number) => {
          if (column.header === 'View' || (column.header === 'Report')) {
            column.actions.forEach((action: any) => {
              const type = action.type;
              action.class = type === 'view' ? 'm-primary-color' :
                type === 'show' ? 'm-primary-color' : '';

              action.icon = type === 'view' ? 'pi pi-eye' :
                type === 'show' ? 'pi pi-book' : '';

              action.tooltip = type === 'view' ? 'View' :
                type === 'show' ? 'Show' : '';
            });
          }
        });
        this.tableCols = this.tableHeader;

        //table data
        tableData.forEach((row: any) => {
          row.when_hurt = moment(row.when_hurt).format('MM-DD-YYYY');
          row.created_at = moment(row.created_at).format('MM-DD-YYYY');
        });
        this.tableData = tableData;
      }
    }));
  }

  //On table column click to view/delete documents
  onDocumentClick(event: any) {
    const { rowData, dataKey } = event;
    if (dataKey.type === CONSTANTS.view || dataKey.type === 'link') this.viewDocumentApi(rowData.id);
    else if (dataKey.type === CONSTANTS.delete) this.onDeleteDocument(rowData.id);
  }

  // On table column click to get assessment questions
  onAssessmentClick(event: any) {
    const { rowData } = event;
    this.screenType = rowData.type;
    if (this.screenType == 'Screen 1' && event?.dataKey?.type == 'show') {
      this.onReportBtnClick(rowData?.injuryReport);
    }
    else if (this.screenType == 'Screen 1') {
      this.subscription.add(this._http.getAssessmentInfo(rowData.id).subscribe({
        next: (res: any) => {
          this.assessments = res.data;
          this.sidebarVisible = true
        }
      }));
    }
    else {
      this.notes = rowData
      this.sidebarVisible = true
    }

  }

  onReportBtnClick(injuryData: any) {
    if (injuryData?.report == null) this.report = 'No record found'
    this.visible = true;
    this.report = injuryData?.report;
  }
  // On table column click to view consent pdf
  onConsentClick(event: any) {
    const { rowData } = event;
    window.open(rowData.url, '_blank');
  }

  //get all consent forms
  getConsents() {
    this.tableData = [];
    this.tableCols = [];
    this.subscription.add(this._http.getAllConsents().subscribe({
      next: (res: any) => {
        const tableHeader = res.data.configs;
        const tableData = res.data.data;

        //table header
        if (tableHeader[tableHeader.length - 1].header === 'Action') {
          tableHeader[tableHeader.length - 1].actions.forEach((action: any) => {
            const type = action.type;
            action.class = type == 'view' ? 'm-primary-color' : ''
            action.icon = type == 'view' ? 'pi pi-eye' : ''
          });
        }
        this.tableCols = tableHeader

        //table data
        tableData.forEach((row: any) => {
          row.created_at = moment(row.created_at).format('MM-DD-YYYY');
        });
        this.tableData = tableData;
      }
    }));
  }

  //Get all documents
  getDocuments() {
    this.tableData = [];
    this.tableCols = [];
    this.subscription.add(
      this._http.getDocumentData().subscribe({
        next: (res: any) => {
          const tableCols = res.configs;
          const tableData = res.data;
          //table header
          tableCols[tableCols.length - 1].actions.forEach((action: any) => {
            if (action.type == 'view') action.class = 'm-primary-color';
          });
          this.tableCols = tableCols;
          //table data
          tableData.forEach((row: any) => {
            row.created_at = moment(row.created_at, "DD/MM/YYYY").format("MM-DD-YYYY");
          });
          this.tableData = tableData;
        }
      })
    );
  }

  //Delete Document Confirmation popup
  onDeleteDocument(documentId: string) {
    this._confirmation.confirm({
      message:
        APP_MESSAGES.confirmationPopupMessages.documentDeleteConfirmation,
      header: APP_MESSAGES.confirmationPopupHeaders.documentDeleteHeader,
      acceptButtonStyleClass: 'p-button-danger p-button-text',
      rejectButtonStyleClass: 'p-button-text m-primary-color ',
      acceptIcon: 'none',
      rejectIcon: 'none',

      accept: () => {
        this.deleteDocumentApi(documentId);
      }
    });
  }

  //Document upload Api
  onUploadClick(payload: Event) {
    if (payload) {
      this.subscription.add(
        this._http.uploadDocument(payload, CONSTANTS.document).subscribe({
          next: (res: any) => {
            if (res)
              this._toaster.showSuccess(
                APP_MESSAGES.successMessage.documentUploadedSuccessfully
              );
            this.getDocuments();
          }
        })
      );
    }
  }

  //Delete document api
  deleteDocumentApi(event: any) {
    this.subscription.add(
      this._http.deleteDocument(event).subscribe({
        next: (res: any) => {
          if (res)
            this._toaster.showSuccess(
              APP_MESSAGES.successMessage.documentDeletedSuccessfully
            );
          this.getDocuments();
        }
      })
    );
  }

  //View document api and document open in new tab
  viewDocumentApi(documentId: any) {
    this.subscription.add(
      this._http.viewDocument(documentId).subscribe({
        next: (res: any) => {
          const url = res.data?.url;
          window.open(url, '_blank');
        }
      })
    );
  }

  doctorNotes() {
    this.tableData = [];
    this.tableCols = [];
    this.subscription.add(this._http.getAllDoctorNotes().subscribe({
      next: (res: any) => {
        const tableHeader = res.data.configs;
        const tableData = res.data.data;
        //table header
        tableHeader[tableHeader.length - 1].actions.forEach((action: any) => {
          if (action.type == 'view') {
            action.class = 'm-primary-color';
            action.icon = "pi pi-eye"
            action.tooltip = "View"
          }
        });
        this.tableCols = tableHeader;

        //table data
        tableData.forEach((row: any) => {
          row.when_hurt = moment(row.when_hurt).format('MM-DD-YYYY');
          row.created_at = moment(row.created_at).format('MM-DD-YYYY');
        });
        this.tableData = tableData;
      }
    }));
  }

  getPrescriptions() {
    this._http.getPrescription(this.userData?.userId).subscribe({
      next: (res: any) => {
        const tableHeader = res.data.configs;
        const tableData = res.data.data;
        tableHeader[tableHeader.length - 1].actions.forEach((action: any) => {
          action.class = action.type == 'view' || action.type == 'download' ? 'm-primary-color' : '';
          action.icon = action.type == 'view' ? "pi pi-eye" : action.type == 'download' ? 'pi pi-download' : '';
          action.tooltip = action.type == 'view' ? "View" : action.type == 'download' ? 'Download' : '';
        });
        this.tableCols = tableHeader;

        //table data
        tableData.forEach((row: any) => {
          row.when_hurt = moment(row.when_hurt).format('MM-DD-YYYY');
          row.created_at = moment(row.created_at).format('MM-DD-YYYY');
        });
        this.tableData = tableData;
      }
    });
  }

  onClickPrescription(event: any) {
    const dataKey = event.dataKey.type
    const downloadUrl = event.rowData.downloadUrl
    if (dataKey === 'view')
      window.open(event.rowData.prescriptionUrl)
    else if (dataKey === 'download') this.downloadPrescription(downloadUrl)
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

  override ngOnDestroy(): void {
    this._store.remove(StorageKeys.activeScreen);
  }


}