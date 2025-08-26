import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../core/utils/app-roles';
import { Unsubscriber } from '../../../core/utils/unsubscriber';
import { MInputDialog } from '../../../shared/components/input-dialog/input-dialog.component';
import { AgoraService } from '../../../shared/services/agora/agora.service';
import { SocketService } from '../../../shared/services/socket/socket.service';
import { MToasterService } from '../../../shared/services/toaster/toaster.service';
import { DashboardApiService } from '../services/dashboard-api.service';
import { ConfirmationService } from 'primeng/api';
import { HeaderKeys } from '../../../core/utils/header-keys';


@Component({
    selector: 'm-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss'
})

export class MDashboardComponent extends Unsubscriber implements OnDestroy {
    duration = [
        { name: 'Last 3 Months', value: '3' },
        { name: 'Last 6 Months', value: '6' },
        { name: 'Last 9 Months', value: '9' },
        { name: 'Last 12 Months', value: '12' },
    ];
    ref: DynamicDialogRef | undefined;

    analyticsOptions = {
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        plugins: {
            legend: {
                labels: {
                    // color: textColor
                }
            }
        },
        scales: {
            x: {
                drawOnChartArea: false,
                ticks: {
                    // color: textColorSecondary,
                    font: {
                        weight: 500,
                        stepSize: 5
                    },
                    min: 0
                },
                grid: {
                    drawOnChartArea: false,
                    // color: surfaceBorder,
                    drawBorder: false
                }
            },
            y: {
                drawOnChartArea: false,
                ticks: {
                    stepSize: 10
                },
                min: 0,
                grid: {
                    drawOnChartArea: false,
                    // color: surfaceBorder,
                    drawBorder: false
                }
            }

        }
    };

    options1: any = {
        indexAxis: 'y',
        scales: {
            x: {
                stacked: false,
                drawOnChartArea: false,
                ticks: {
                    stepSize: 1
                },
                min: 0,
                // max: 5
            },
            y: {
                ticks: {
                    min: 0,
                    // max: 100
                }
            }
        },
    };

    basicData: any;
    options = {
      minHeight:400,
        scales: {
            y: {
                stacked: false,
                ticks: {
                    callback: function (value: any) {
                        return value; // Custom values for y-axis
                    },
                    stepSize: 10, // Custom step size
                    // max: 100 // Maximum value
                },
                min: 0, // Minimum value
                grid: {
                    drawOnChartArea: false
                }
            },
            x: {
                stack: false,
                grid: {
                    drawOnChartArea: false
                },
                ticks: {
                    min: 0, // Minimum value
                    // max: 100 // Maximum value
                }
            }
        }
    };
    data!: { labels: string[]; datasets: { label: string; data: number[]; fill: boolean; borderColor: string; tension: number; }[]; };
    role = APP_ROLES[this._store.getRole()];
    numberOfUsers!: any
    numberOfAppointments!: any
    injuryAnalytics!: any
    healthReport!: any
    muscleActivity!: any
    stress!: any
    mskHealthGraphData!: any
    injuryCareMap!: any;
    month = this.duration[0]
    lineAnalyticsMonth = this.duration[0]
    barAnalyticsMonth = this.duration[0]
    healthReportMonth = this.duration[0]
    mskHealthGraphMonth = this.duration[0]
    injuryCareMapMonth = this.duration[0]
    injuryAnalyticsMonth = this.duration[0]
    numberOfUserMonth = this.duration[0]
    numberOfAppointmentsMonth = this.duration[0]
    numberOfDoctors!: number
    numberOfPatients!: number
    totalNumberOfAppointments!: number;
    teleHealthCalls!: any[]
    pendingForApproval!: any[]
    pendingDocRequests!: any[]
    selectedCity2: any;
    cities2: any[] | undefined;
    callData!: any[]
    aptId!: string;
    receiverId!: string;
    dummyMonth = this.duration[1]
    dummyData = {
        labels: ['2024', '2026', '2028', '2030'],
        datasets: [
            {
                label: '',
                data: [],
                fill: false,
                borderColor: '#b3ecf2',
                tension: 0.4
            }
        ]
    };

    dummyData2 = {
        labels: ['01', '01', '03', '04', '05', '06', '07', '08', '09', '10'],
        datasets: [
            {
                label: '',
                data: [],
                fill: false,
                borderColor: '#b3ecf2',
                tension: 0.4
            }
        ]
    };
    dummyData3 = {
        labels: ['10', '20', '30', '40', '50'],
        datasets: [
            {
                label: '',
                data: [],
                fill: false,
                borderColor: '#b3ecf2',
                tension: 0.4
            }
        ]
    };
    constructor(public dialog: DialogService,
        private _store: StorageService,
        private _http: DashboardApiService,
        private _dialogService: DialogService,
        private _toaster: MToasterService,
        private _agora: AgoraService,
        private router: Router,
        private _socket: SocketService,
        private _confirmation: ConfirmationService
    ) {
        super();
        this._store.save(HeaderKeys.hideSpinner, true);
        this.subscription.add(this._socket.onShowCallBtn.subscribe({
            next: (res) => {
                if (this.role === 'doctor') {
                    this.getTeleHealthCalls();
                }
                else if (this.role === 'admin') {
                    this.getTeleHealthCallsAdmin();
                }
            }
        }));
    }

    ngOnInit() {
        if (this.role === 'admin') {
            this.getTotalUsers();
        }
        this.fetchDataBasedOnRole()
        localStorage.removeItem('startTime')
    }

    openMarkAsComplete() {
        // localStorage.removeItem('callDroppedBy');
        // let agoraData = JSON.parse(localStorage.getItem('agoraData') as any);
        let agoraData = this._store.getAgoraData();
        this._confirmation.confirm({
            message: 'Do you want to mark this appointment as complete?',
            header: 'Mark As Complete',
            acceptIcon: 'none',
            rejectIcon: 'none',
            accept: () => {
                this.markAsComplete(agoraData.appointment_id)
            },
        });
    }

    markAsComplete(id: any) {
        let payload: any = {
            appointment_id: id
        }
        this._http.onMarkAsComplete(payload).subscribe({
            next: (res: any) => {
                this._toaster.showSuccess('Appointment marked as completed successfully.');
                this.getTeleHealthCalls();
            }
        });
    }

    fetchDataBasedOnRole() {
        if (this.role === 'doctor') {
            this.gteDoctorData();
        } else if (this.role === 'patient') {
            this.getPatientData();
        } else if (this.role === 'admin') {
            this.getAdminData();
        }
    }

    gteDoctorData() {
        this.getLineAnalytics();
        this.getBarAnalytics();
        this.getTeleHealthCalls();
        this.getPendingRequests();
    }

    getPatientData() {
        this.getInjuryCareMap();
        this.getTeleHealthCallsPatient();
    }

    getAdminData() {
        this.getNumberOfUsers();
        this.getNumberOfAppointments();
        this.getTeleHealthCallsAdmin();
        this.getRecentDocReq();
    }

    onMonthChange(event: any, prop: string) {
        switch (prop) {
            case 'patient': this.lineAnalyticsMonth = event.value;
                this.getBarAnalytics();
                break;
            case 'barAnalytics': this.barAnalyticsMonth = event.value
                this.getLineAnalytics();
                break;
            case 'healthReport': this.healthReportMonth = event.value;
                this.getHealthReport();
                break;
            case 'mskHealthGraph': this.mskHealthGraphMonth = event.value;
                this.mskHealthGraphData();
                break;
            case 'injuryCareMap': this.injuryCareMapMonth = event.value;
                this.getInjuryCareMap();
                break;
            case 'injuryAnalytics': this.injuryAnalyticsMonth = event.value
                this.getInjuryAnalytics();
                break;
            case 'numberOfUsers': this.numberOfUserMonth = event.value;
                this.getNumberOfUsers();
                break;
            case 'numberOfAppointments': this.numberOfAppointmentsMonth = event.value
                this.getNumberOfAppointments();
                break;
            default: break;
        }
    }

    getTotalUsers() {
        this._http.onGetUsers().subscribe({
            next: (res: any) => {
                this.numberOfDoctors = res.data?.doctors
                this.numberOfPatients = res.data?.patients
                this.totalNumberOfAppointments = res.data?.Appointments
            }
        })
    }

    getTeleHealthCalls() {
        this._http.onGetTeleHealthCalls().subscribe({
            next: (res: any) => {
                this.teleHealthCalls = res.data
            }
        })
    }

    approveDocRequest(data: any, action: string) {
        if (action === 'approve') {
            const payload = {
                status: 1
            }
            const id = data.id;
            this._http.onRequestAction(id, payload).subscribe({
                next: (res: any) => {
                    this._toaster.showSuccess('Request approved successfully');
                    this.getRecentDocReq();
                }
            });
        }
    }

    rejectDocRequest(data: any, action: string) {
        if (action === 'reject') {
            const id = data.id
            const payload = {
                status: 2,
                reason: ''
            }
            this.ref = this._dialogService.open(MInputDialog, {
                header: 'Please provide a reason',
                contentStyle: { overflow: 'auto' },
                width: '30%',
                data: { isCheckBox: false }
            });

            this.ref.onClose.subscribe((result: any) => {
                if (result) {
                    payload.reason = result.note;
                    this._http.onRequestAction(id, payload).subscribe({
                        next: (res) => {
                            this._toaster.showSuccess('Request declined successfully');
                            this.getRecentDocReq();
                        }
                    })
                }
            });
        }
    }

    getTeleHealthCallsAdmin() {
        this._http.onGetTeleHealthCallsAdmin().subscribe({
            next: (res: any) => {
                this.teleHealthCalls = res.data
            }
        })
    }

    getTeleHealthCallsPatient() {
        this._http.onGetTeleHealthCallsPatient().subscribe({
            next: (res: any) => {
                this.teleHealthCalls = res.data
            }
        })
    }

    getRecentDocReq() {
        this._http.onGetAllRequests().subscribe({
            next: (res: any) => {
                this.pendingDocRequests = res.data.data
            }
        })
    }

    getInjuryAnalytics() {
        this._http.onGetInjuryAnalytics(this.injuryAnalyticsMonth.value).subscribe({
            next: (res: any) => {
                this.injuryAnalytics = res.data;
            }
        })
    }

    getLineAnalytics() {
        this._http.onGetLineAnalytics(this.barAnalyticsMonth.value).subscribe({
            next: (res: any) => {
                this.basicData = res.data;
            }
        })
    }

    getBarAnalytics() {
        this._http.onGetBarAnalytics(this.lineAnalyticsMonth.value).subscribe({
            next: (res: any) => {
                this.data = res.data;
            }
        })
    }

    getNumberOfUsers() {
        this._http.onGetNumberOfUsers(this.numberOfUserMonth.value).subscribe({
            next: (res: any) => {
                this.numberOfUsers = res.data;
            }
        })
    }

    getNumberOfAppointments() {
        this._http.onGetNumberOfAppointments(this.numberOfAppointmentsMonth.value).subscribe({
            next: (res: any) => {
                this.numberOfAppointments = res.data;
            }
        })
    }

    getHealthReport() {
        this._http.onGetHealthReport(this.healthReportMonth.value).subscribe({
            next: (res: any) => {
                this.healthReport = res.data[0];
                this.muscleActivity = res.data[1];
                this.stress = res.data[2]
            }
        })
    }

    getMskHealthGraph() {
        this._http.onGetMskHealthGraph(this.mskHealthGraphMonth.value).subscribe({
            next: (res: any) => {
                this.mskHealthGraphData = res.data;
            }
        })
    }

    getInjuryCareMap() {
        this._http.onGetInjuryCareMap(this.injuryCareMapMonth.value).subscribe({
            next: (res: any) => {
                // this.options1.scales.x.max = res.data?.maxNum;
                this.injuryCareMap = res.data;
            }
        });
    }

    getPendingRequests() {
        this._http.onGetPendingRequests().subscribe({
            next: (res: any) => {
                this.pendingForApproval = res.data.data
            }
        })
    }

    rejectAppointmentDialog(event: any, type: string) {
        this.ref = this._dialogService.open(MInputDialog, {
            header: 'Please provide a reason',
            contentStyle: { overflow: 'auto' },
            width: '30%',
            data: { isCheckBox: true }
        });
        this.ref.onClose.subscribe((result) => {
            if (result) this.appointmentRequestApi(event, type, result);
        });
    }

    appointmentRequestApi(details: any, reqType: string, result?: any) {
        const requestType = reqType
        const payload: any = {
            slot_id: details.slot_id,
            appointment_id: details.id,
            type: requestType == 'reject' ? 2 : 1,
            notes: result?.note || '',
            slot_available: details?.slot_available || false
        }

        this._http.onApproveRequest(payload).subscribe({
            next: (res: any) => {
                this._toaster.showSuccess(requestType === 'approve' ?
                    'Appointment request accepted Successfully!' :
                    'Appointment request rejected Successfully!');
                this.getPendingRequests();
                this.getTeleHealthCalls();
            }
        });
    }

    makeCall(rowData: any) {
        this._socket.socket.connect();
        switch (this.role) {
            case 'doctor': this.getDoctorToken(rowData)
                break;
            default: break;
        }
    }

    getDoctorToken(rowData: any) {
        this._http.onGetCallData(rowData.id).subscribe({
            next: (res: any) => {
                this._store.setAgoraData(res?.data);
                this._agora.redirectToVideoCall(res?.data?.token, rowData.id)
            }
        })
    }

    navigateToNotes(row: any) {
        this.router.navigate(['/main/call-container'], { state: { aptId: row.id, from: 'video_call' } })
    }

    get getVideoStatus() {
        // return sessionStorage.getItem('videoStatus') || '';
        return this._store.getVideoStatus();
      }
}
