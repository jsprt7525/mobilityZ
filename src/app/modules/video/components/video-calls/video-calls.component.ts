import { Component, OnInit } from '@angular/core';
import { VideoCallApiService } from '../../services/video-call-api.service';
import { SocketService } from '../../../../shared/services/socket/socket.service';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { AppointmentsHelperService } from '../../../appointments/services/appointments-helper/appointments-helper.service';
import { CapitalcasePipe } from '../../../../core/pipes/capitalcase.pipe';
import { DashboardApiService } from '../../../dashboard/services/dashboard-api.service';
import { AgoraService } from '../../../../shared/services/agora/agora.service';
import { StorageService } from '../../../../core/services/storage/storage.service';

@Component({
  selector: 'm-video-calls',
  templateUrl: './video-calls.component.html',
  styleUrl: './video-calls.component.scss'
})
export class MVideoCallsComponent extends Unsubscriber implements OnInit {
  tableHeader: any;
  tableData: any;

  ngOnInit(): void {
    this.getVideoCalls();
  }
  constructor(
    private _http: VideoCallApiService, 
    private _https: DashboardApiService, 
    private _socket: SocketService, 
    private _helper: AppointmentsHelperService, 
    private _capitalCase: CapitalcasePipe, 
    private _agora:AgoraService,
    private _store: StorageService
  ) {
    super();
    this.subscription.add(this._socket.getUpdatedAdminCalls.subscribe({
      next: ((res:any) => {
        this.getVideoCalls();     
      }) 
      
    }))
  }

  getVideoCalls() {
    this._http.onGetOngoingVideoCalls().subscribe({
      next: (res: any) => {
        const tableColumns = res.data.headerConfigs;

        if (tableColumns[tableColumns.length - 1].header === 'Action') {
          tableColumns[tableColumns.length - 1].actions.forEach((action: any) => {
            const type = action.type;
            action.class = type == 'join' ? 'm-primary-color' : '';
            action.icon = type == 'join' ? 'pi pi-phone' : '';
            action.tooltip = type == "join" ? 'Join Call' : '';
          });
        }
        this.tableHeader = tableColumns;
        const tableData = res.data.data;
        tableData?.forEach((row: any) => {
          // if(type === 'request' && this.isDoctor){
          row.date = this._helper.unixConvertDateFormat(row.date);
          row.start_time = this._helper.unixConvertTime(row.start_time);
          row.end_time = this._helper.unixConvertTime(row.end_time);
          // }
        });
        this.tableData = tableData;
      }
    })
  }

  onColumnClick(event: any) {
    const { dataKey } = event;
    const { rowData } = event
    if (dataKey.type == 'join') {
        let payload = {
            appointment_id: rowData.appointment_id,
            dr_id: rowData.dr_id,
            patient_id: rowData.patient_id,

        }
        this.subscription.add(this._https.onGetAdminToken(payload).subscribe({
            next: (res: any) => {
                let data:any = {
                    patient: { patient_id: rowData?.patient_id, user_name: rowData?.patient },
                    doctor: { dr_id: rowData?.dr_id, user_name: rowData?.doctor },
                    appointment_id: rowData?.appointment_id
                }
                data.token = {
                  channel_name: res?.data?.channel_name,
                  token: res?.data?.token
                } 
                // localStorage.setItem('agoraData', JSON.stringify(data))
                this._store.setAgoraData(data);
                this._agora.redirectToVideoCall(res.data, rowData.appointment_id)
            }
        }));
    }
    }
  
}


