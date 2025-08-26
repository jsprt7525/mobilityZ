import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable, Subscription, interval } from 'rxjs';
import { StorageService } from '../../../core/services/storage/storage.service';
import { StorageKeys } from '../../../core/utils/storage-keys';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  reconnectSubscription: Subscription | null = null;

  currentMessage = this.socket.fromEvent<any>('sendMessage');
  currentGroupMessage = this.socket.fromEvent<any>('sendGroupMessage');
  getTyping = this.socket.fromEvent<any>('typing');
  getStopTyping = this.socket.fromEvent<any>('stopTyping');
  getNewNotification = this.socket.fromEvent<any>('newNotification');
  getNotificationRead = this.socket.fromEvent<any>('readNotification');
  keepAliveSubscription!: Subscription;

  getRinging = this.socket.fromEvent<any>('ringing');      // To handle the ringing modals of doctor and patient.
  handleCallAccepted = this.socket.fromEvent<any>('handleCallAccepted');       //To handle the event of call accept by patient.
  handleCallDisconnected = this.socket.fromEvent<any>('handleCallDisconnected');        // To handle the call disconnection on ringing modals.
  handleCallAbort = this.socket.fromEvent<any>('handleCallAbort');         //To handle the call leave when joined video call.
  handleAdminJoinedRoom = this.socket.fromEvent<any>('joinedRoom');           // To handle and update data when admin joins call.
  onShowCallBtn = this.socket.fromEvent<any>('showCallBtn');           // To handle updated calls on dashboard.
  onHandleMarkAsComplete = this.socket.fromEvent<any>('markAsComplete');      //To handle the mark as complete event on dashboard.
  onHandlePatientFeedback = this.socket.fromEvent<any>('patientFeedback');     //To handle and open patient feedback.
  onHandleComputerVision = this.socket.fromEvent<any>('onComputerVision')      // To handle the computer vision start/stop on patient side.
  getUpdatedAdminCalls = this.socket.fromEvent<any>('getUpdatedAdminCalls'); //To handle the ongoing video calls on the admin side
  handlePatientVideoMute = this.socket.fromEvent<any>('isPatientVideoMute');
  handleUpdatedNotes = this.socket.fromEvent<any>('getNotesEvent');

  constructor(public socket: Socket, private _store: StorageService) {
    this.socket.on('connect', () => {
      console.log('socket connected', this.socket.ioSocket.id);
      if(this.reconnectSubscription) this.reconnectSubscription.unsubscribe();
    });
    
    this.socket.on('disconnect', () => {
      console.log('socket disconnected');
      const userId = this._store.getEncryptedData(StorageKeys.userInfo)?.userId;
      if (userId && !this.reconnectSubscription) {
        this.reconnectSubscription = interval(1000).subscribe(() => {
          console.log('Attempting to reconnect...');
          this.socket.connect();
        });
      }
    });
    
    this.keepAliveSubscription = interval(5000).subscribe(() => {
      // console.log("ping")
      this.socket.emit('keepalive', { message: 'ping' });
    });
  }

  onDisconnect() {
    this.socket.disconnect();
  }

  sendMessage(type: string, message: any): void {
    let obj = {
      event: type,
      data: message
    }
    this.socket.emit(type, obj);
  }

  onTyping(payload: any) {
    this.socket.emit('typing', payload);
  }

  onStopTyping(payload: any) {
    this.socket.emit('stopTyping', payload);
  }

  notificationRead(notificationId: any) {
    this.socket.emit('readNotification', notificationId);
  }

  onHandleCallAccepted(id: string) {
    this.socket.emit('handleCallAccepted', id)
  }

  onHandleCallDisconnected(id: any) {
    this.socket.emit('handleCallDisconnected', id)
  }

  onHandleCallAbort(data: any) {
    this.socket.emit('handleCallAbort', data)
  }

  onHandleComputerVisionEmit(data: any) {
    this.socket.emit('onComputerVision', data);
  }

  onHandlePatientVideoMuteEmit(data: any) {
    this.socket.emit('isPatientVideoMute', data);
  }

  onLogout(): Observable<string> {
    return new Observable<string>((observer) => {
      this.socket.on('logout', (username: string) => {
        observer.next(username);
      });
    });
  }

  onEnableChat(payload: any): void {    
    this.socket.emit('isChatEnabled', payload);
  }
}

