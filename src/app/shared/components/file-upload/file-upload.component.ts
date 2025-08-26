import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild, input } from '@angular/core';

@Component({
  selector: 'm-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class MFileUploadComponent implements AfterViewInit {
  @ViewChild("fileUpload") fileUpload!: any;
  @Output() onUpload = new EventEmitter();
  @Output() onClear = new EventEmitter();
  @Input() maxSize!: number;
  @Input() buttonLabel!: string;
  @Input() acceptedFiles!: any;
  @Input() type!: string;
  @Input() icon: string = 'pi pi-upload';
  @Input() class: string = '';
  @Input() styleClass: string = '';

  filename: any = '';

  constructor() { }

  ngAfterViewInit(): void {
    const button = this.fileUpload.el.nativeElement.querySelector('span.p-fileupload-choose .p-button-label')
    button.innerHTML = this.buttonLabel;
  }

  onFileSelect(event: any) {
    this.fileUpload.msgs=[];
    let file: File = event.files[0];
    if (file) {
      this.filename = file;
      let formData: any = new FormData();
      formData.append(this.type, file);
      this.onUpload.emit(formData);
      this.fileUpload.clear();
    }
  }
}
