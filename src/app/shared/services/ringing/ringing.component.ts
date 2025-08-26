import { AfterViewInit, Component } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../core/services/storage/storage.service';
import { Unsubscriber } from '../../../core/utils/unsubscriber';
import { MCallAcceptRejectModalComponent } from '../../components/video-calling/call-accept-reject-modal/call-accept-reject-modal.component';
import { MCallingModalComponent } from '../../components/video-calling/calling-modal/calling-modal.component';
import { AgoraService } from '../agora/agora.service';
import { SocketService } from '../socket/socket.service';
import { MToasterService } from '../toaster/toaster.service';
import { CommonService } from '../../../core/services/storage/common.service';
import { FeedbackFormComponent } from '../../components/video-calling/feedback-form/feedback-form.component';

@Component({
    selector: 'm-ringing',
    template: ``
})
export class RingingComponent extends Unsubscriber implements AfterViewInit {
    userData: any;
    ref: DynamicDialogRef | undefined;
    constructor(public _socket: SocketService, public _storage: StorageService,
        public dialog: DialogService,
        public _dialogservice: DynamicDialogRef,
        public _agora: AgoraService,
        public _toaster: MToasterService,
        public _router: Router,
        public _common: CommonService
    ) {
        super();
    }

    ngAfterViewInit(): void {
       let shouldFeedbackOpen:any = JSON.parse(localStorage.getItem('openFeedback') as any)
        if(shouldFeedbackOpen == true) this.openPatientFeedbackModal();
        this.userData = this._storage.getUserData();
        this.subscription.add(this._socket.getRinging.subscribe((res: any) => {
            if (res) {
                // localStorage.setItem('agoraData', JSON.stringify(res));
                // this._storage.setAgoraData(res);
                if (this.userData.role == res.doctor.role) this.onDoctorSideRingingModal(res);
                if (this.userData.role == res.patient.role) {
                    this._storage.setAgoraData(res);
                    this.onShowPatientRingingModal(res);
                } 
            }
        }));

        this.subscription.add(this._socket.onHandlePatientFeedback.subscribe((res: any) => {
            // if (res) this.openPatientFeedbackModal();
            localStorage.setItem('openFeedback',JSON.stringify(true))
        }));
    }

    onShowPatientRingingModal(data: any) {
        this.ref = this.dialog.open(MCallAcceptRejectModalComponent, {
            data: data,
            contentStyle: { overflow: 'auto' },
            width: '300px',
            closable: false,
        });
        this.ref.onClose.subscribe((result) => {
            if (result == 'accepted') {
                // let agoraData: any = JSON.parse(localStorage.getItem('agoraData') as any);
                let agoraData = this._storage.getAgoraData();
                this.enterVideoCall(agoraData)
            } else if (result == 'rejected') {
                let data = this._common.fetchDisconnectorDetails('patient');
                this._socket.onHandleCallDisconnected(data);
            } else if ('cancelled') {
                this._toaster.showInfo(`${data.doctor.user_name} cancelled the call!`);
            }
        });
    }

    enterVideoCall(agoraData: any) {
        this._agora.redirectToVideoCall(agoraData.token, agoraData.appointment_id);
        delete agoraData.token;
        agoraData.dr_id = agoraData.doctor.dr_id;
        this._socket.onHandleCallAccepted(agoraData);
    }

    onDoctorSideRingingModal(data: any) {
        this.ref = this.dialog.open(MCallingModalComponent, {
            data: data,
            contentStyle: { overflow: 'auto' },
            width: '300px',
            closable: false,
        });
        this.ref.onClose.subscribe((result) => {
        });
    }

    openPatientFeedbackModal() {
        localStorage.removeItem('openFeedback')
        this.ref = this.dialog.open(FeedbackFormComponent, {
            contentStyle: { overflow: 'auto' },
            closable: true,
        });
        this.ref.onClose.subscribe((result) => {

        });
    }

}