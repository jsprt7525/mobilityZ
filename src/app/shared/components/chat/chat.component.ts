import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, OnDestroy, Output, SimpleChanges, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { CommonHttpService } from '../../../core/services/common-http.service';
import { StorageService } from '../../../core/services/storage/storage.service';
import { CONSTANTS } from '../../../core/utils/app-constants';
import { SocketService } from '../../services/socket/socket.service';
import { fromEvent, map, debounceTime, distinctUntilChanged } from 'rxjs';
import { CryptoService } from '../../../core/services/crypto/crypto.service';

@Component({
  selector: 'm-chat',
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnChanges, AfterViewInit, OnDestroy {
  @ViewChild('myScrollContainer') myScrollContainer!: ElementRef;
  @ViewChild('messageField', { static: true }) messageFieldRef!: ElementRef;

  senderId: string = '';
  @Input() typing!: boolean;
  @Input() chatScreen!: string;
  @Input() receiverId: string = '';
  @Input() appointmentId: string = '';
  @Input() messages: any[] = [];
  @Input() metaData: any;
  @Output() getOldMessages = new EventEmitter();

  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = ".jpeg, .jpg, .pdf, .png , .doc";

  constructor(
    _storage: StorageService,
    private _commonApiService: CommonHttpService,
    private _socket: SocketService,
    private element: ElementRef,
    private _crypto: CryptoService
  ) {    
    this.senderId = _storage.getUserData().userId;
    this.isChatEnabled(true)
  }

  ngAfterViewInit(): void {
    fromEvent(this.messageFieldRef.nativeElement, 'input')
      .pipe(
        map((event: any) => (event.target as HTMLInputElement).value),
        debounceTime(3000),
        distinctUntilChanged()
      )
      .subscribe(() => {
        const payload = {
          senderId: this.senderId,
          receiverId: this.receiverId
        }
        this._socket.onStopTyping(payload);
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((this.messages?.length <= 10 && this.chatScreen === 'group') || (this.messages?.length && this.chatScreen === 'single') || changes['messages'].previousValue?.length + 1 === changes['messages'].currentValue?.length) {
      setTimeout(() => {
        const imageMessages = this.element.nativeElement.querySelectorAll('p-image');
        if (imageMessages?.length) {
          imageMessages.forEach((image: any) => {
            image.querySelector('img').onload = () => this.scrollToBottom();
          });
          this.scrollToBottom()
        } else
          this.scrollToBottom();
      }, 10);
    }
  }

  @HostListener('document:keydown.enter', ['$event']) onKeydownHandler(evt: KeyboardEvent) {
    if (evt.key === 'Enter' && this.messageField.value.length > 0) this.doSendMessage();
  }

  scrollToBottom(): void {
    const element = this.myScrollContainer.nativeElement;
    element.scrollTo(0, element.scrollHeight);
  }

  isChatEnabled(status: boolean){
    let payload = {
      status: status,
      userId: this.senderId,
      event: 'isChatEnabled'
    }
    this._socket.onEnableChat(payload)
  }

  doSendMessage() {
    this.messageField.value = this._crypto.encrypt(this.messageField.value.trim());
    if (this.messageField.value.length === 0) return;

    const payload = this.messagePayload('text', this.messageField.value);
    const screenType = this.chatScreen === 'single' ? 'sendMessage' : 'sendGroupMessage';
    this._socket.sendMessage(screenType, payload);
    this.messageField.value = '';
    this.typing = false;
  }

  viewFile(fileUrl: string) {
    window.open(fileUrl, '_blank');
  }

  onUpload(event: any) {
    const fileType = event.get('questionnaire').type;
    this._commonApiService.uploadChatAttachment(event).subscribe({
      next: (response: any) => {
        const url = response.data;
        const type = fileType === 'image/png' || fileType === 'image/jpeg' ? 'image' : 'file';
        this.attachmentSend(type, url);
      }
    });
  }

  onScroll() {
    if (this.myScrollContainer.nativeElement.scrollTop <=100 && this.chatScreen === 'group') {
      this.metaData.currentPage--;
      const page = this.metaData.currentPage;
      if (page > 0) {
        this.getOldMessages.emit(page);
      }
    }
  }

  attachmentSend(type: string, url: string) {
    const payload = this.messagePayload(type, url);
    const screenType = this.chatScreen === 'single' ? 'sendMessage' : 'sendGroupMessage';
    this._socket.sendMessage(screenType, payload);
  }

  onTyping() {
    const payload = {
      senderId: this.senderId,
      receiverId: this.receiverId
    }
    this._socket.onTyping(payload);
  }

  onStopTyping() {
    const payload = {
      senderId: this.senderId,
      receiverId: this.receiverId
    }
    this._socket.onStopTyping(payload);
  }

  messagePayload(fileType: string, message: string) {
    let payload: any = {
      senderId: this.senderId,
      message: message,
      fileType: fileType
    }
    if (this.chatScreen === 'single') {
      payload.appointmentId = this.appointmentId,
        payload.receiverId = this.receiverId
    }
    return payload;
  }

  private get messageField(): HTMLInputElement {
    return this.messageFieldRef.nativeElement;
  }

  ngOnDestroy(): void {
    this.isChatEnabled(false);
  }
}
