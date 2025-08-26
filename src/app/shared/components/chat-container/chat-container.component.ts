import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Unsubscriber } from '../../../core/utils/unsubscriber';
import { SocketService } from '../../services/socket/socket.service';
import { CommonHttpService } from '../../../core/services/common-http.service';
import { StorageService } from '../../../core/services/storage/storage.service';
import moment from 'moment';
import { CryptoService } from '../../../core/services/crypto/crypto.service';

@Component({
  selector: 'm-chat-container',
  templateUrl: './chat-container.component.html',
  styleUrl: './chat-container.component.scss'
})
export class ChatContainerComponent extends Unsubscriber implements OnInit {
  @Input() isChatEnabled: boolean = false;

  @Input() appointmentId: string = '';
  @Input() receiverId: string = '';
  @Input() chatScreen: string = 'single'; // single and group
  @Output() onHide = new EventEmitter();

  messages: any[] = [];
  typing: boolean = false;
  metaData: any[] = [];

  constructor(private _socket: SocketService, private _http: CommonHttpService, private _store: StorageService, private _crypto: CryptoService) {
    super();
  }

  ngOnInit(): void {
    this.getAllMessages();
    this.getNewMessage();
    this.getTyping();
    this.getStopTyping();
  }

  getAllMessages(page = 0) {
    const payload: any = {
      senderId: this._store.getUserData().userId
    }
    if (this.chatScreen === 'single' || this.chatScreen === 'video') payload.receiverId = this.receiverId;

    this.subscription.add(this._http[this.chatScreen === 'single' || this.chatScreen === 'video' ? 'getAllMessages' : 'getAllGroupMessages'](payload).subscribe({
      next: (res: any) => {
        if (res.data?.data) {
          const messages = res.data?.data;
          messages.forEach((message: any) => {
            if(message.fileType === 'text') message.message = this._crypto.decrypt(message.message);
            else message.message = message.message;
            message.createdAt = moment(message.createdAt).format('hh:mm A');
          });

          if (page > 0 && this.chatScreen === 'group') this.messages = [...messages, ...this.messages];
          else this.messages = messages;
          this.metaData = res.data.metaData;
        }
      }
    }));
  }

  getNewMessage() {
    this.subscription.add(this._socket[this.chatScreen === 'single' ? 'currentMessage' : 'currentGroupMessage'].subscribe((data: any) => {
      data.createdAt = moment(data.createdAt).format('hh:mm A');
      if(data.fileType === 'text'){
        data.message = this._crypto.decrypt(data.message);
        this.messages = [...this.messages, data];
        this.typing = false;
      }
      else{
        data.message = data.message;
        this.messages = [...this.messages, data];
        this.typing = false;
      }
    })
    )
  }

  getTyping() {
    this._socket.getTyping.subscribe((res: any) => {
      this.typing = true;
    });
  }

  getStopTyping() {
    this._socket.getStopTyping.subscribe((res: any) => {
      this.typing = false;
    });
  }

  onHideSidebar() {
    this.onHide.emit();
  }
  
}
