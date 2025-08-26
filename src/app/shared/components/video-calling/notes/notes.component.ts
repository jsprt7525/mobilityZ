import { Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';
import { CommonHttpService } from '../../../../core/services/common-http.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { HeaderKeys } from '../../../../core/utils/header-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { SocketService } from '../../../services/socket/socket.service';

@Component({
  selector: 'm-notes',
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.scss'
})
export class MNotesComponent extends Unsubscriber implements OnInit {
  @Input() aptId!: any;
  notes!: any[]
  note!: string
  from: string = '';
  @ViewChild('myScrollContainer', { static: true })
  private myScrollContainer!: ElementRef;
  @ViewChild('messageField', { static: true }) messageFieldRef!: ElementRef;
  constructor(
    private _http: CommonHttpService,
    private _store: StorageService,
    private _socket: SocketService
  ) {
    super();
    this.subscription.add(this._socket.handleUpdatedNotes.subscribe((res: any) => {
      if (res) this.getNotes();
    }));
   }

  ngOnInit(): void {
    this.getNotes();
  }

  scrollToBottom(): void {
    const element = this.myScrollContainer.nativeElement;
    element.scrollTo(0, element.scrollHeight);
  }


  getNotes() {
    // const { aptId } = history.state
    this._store.save(HeaderKeys.hideSpinner, true);
    this._http.getNotes(this.aptId).subscribe({
      next: (res: any) => {
        this.notes = res.data.map((note: any) => {
          return note.notes
        });
        setTimeout(() => this.scrollToBottom(), 10);
      }
    })
  }
  @HostListener('document:keydown.enter', ['$event']) onKeydownHandler(evt: KeyboardEvent) {
    if (evt.key === 'Enter' && this.messageField.value.length > 0) this.saveNotes();
  }

  saveNotes() {
    this.messageField.value = this.messageField.value.trim();
    if (this.messageField.value.length === 0) return;

    // const { aptId } = history.state;
    const payload = {
      appointment_id: this.aptId,
      notes: this.note
    }
    this._store.save(HeaderKeys.hideSpinner, true);
    if(this.note){
      this._http.saveNotes(payload).subscribe((data: any) => {
        this.notes.push(this.note);
        setTimeout(() => this.scrollToBottom(), 10);
        this.note = ''
      })
    }
  }

  private get messageField(): HTMLInputElement {
    return this.messageFieldRef.nativeElement;
  }
 
}