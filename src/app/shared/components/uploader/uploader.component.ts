import { Component, EventEmitter, Input, Output } from '@angular/core';
// import { CONSTANTS } from 'src/app/core/utils/app-constants';
// import { LanguageService } from '../../services/language.service';
// import { StorageService } from 'src/app/core/services/storage/storage.service';
import { FormGroup } from '@angular/forms';
import { DialogService } from 'primeng/dynamicdialog';
// import { FileViewerComponent } from '../file-viewer/file-viewer.component';

@Component({
  selector: 'm-uploader',
  templateUrl: './uploader.component.html',
  styleUrls: ['./uploader.component.scss'],
  providers: [DialogService]
})
export class UploaderComponent {

  // @Output() onUpload = new EventEmitter();
  // @Output() onClear = new EventEmitter();
  // @Input() uploadLogo: boolean = false;
  // @Input() multipleFiles: boolean = true;
  // // @Input() maxSize: number = CONSTANTS.fileUpload.maxSize;
  // // @Input() acceptedFiles: string = CONSTANTS.fileUpload.fileTypes;
  // @Input() buttonLabels: any = {
  //   // choose: CONSTANTS.fileUploader.buttons.choose,
  //   // upload: CONSTANTS.fileUploader.buttons.upload,
  //   // cancel: CONSTANTS.fileUploader.buttons.cancel
  // };
  // @Input() form!: FormGroup;
  // @Input() fileLimit!: number;

  // errorCount: number = 0;
  // config: any;
  // fileTypeConfigs: any = []



  // // constructor(private _toaster: ToasterService, private _translation: LanguageService, @Inject(DOCUMENT) private document: Document,
  // //   private renderer: Renderer2, private _storage: StorageService, private dialogService: DialogService, private _spinner: SpinnerService) {
  // //   this.config = { ...this._storage.metaData?.documentTypes };
  // // }

  // // onFileSelect(fileUploader: any) {
  // //   // setTimeout(() => {
  // //   //   let buttons = this.document.querySelectorAll(CONSTANTS.fileUploader.errorCloseButtonSelector)

  // //   //   this.errorCount = buttons.length;
  // //   //   for (let i = 0; i < this.errorCount; i++) {
  // //   //     this.renderer.listen(buttons[i], 'click', this.onErrorClose.bind(this, fileUploader));
  // //   //   }
  // //   // })

  // //   let length = fileUploader.files.length - this.fileTypeConfigs.length;
  // //   let config: any;

  // //   if (length < 1)
  // //     return

  // //   for (let index = 0; index < length; index++) {
  // //     config = { ...this.config };
  // //     config.dataKey = 1;

  // //     while (this.form?.controls![config.dataKey]) {
  // //       config.dataKey++;
  // //     }
  // //     this.form?.addControl(config.dataKey, new FormControl(""));
  // //     this.fileTypeConfigs.push(config);
  // //   }
  // //   // this.cdk.detectChanges();
  // // }

  // onErrorClose(fileUploader: any) {
  //   if (this.errorCount > 1)
  //     this.errorCount--;
  //   else
  //     fileUploader.msgs = [];
  // }

  // getImageURL(file: any) {
  //   return file.objectURL.changingThisBreaksApplicationSecurity;
  // }

  // clearAll(fileUploader: any) {
  //   fileUploader.files = [];
  //   fileUploader.msgs = [];
  //   this.onClear.emit();
  // }

  // formatBytes(bytes: number, decimals = 2) {
  //   if (!+bytes) return '0 Bytes'

  //   const k = 1024;
  //   const dm = decimals < 0 ? 0 : decimals;
  //   const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  //   const i = Math.floor(Math.log(bytes) / Math.log(k))

  //   return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
  // }

  // onActionClick(event: any, index: any, fileUploader: any) {
  //   switch (event.button) {
  //     case "Close":
  //       fileUploader.files.splice(index, 1);
  //       this.form.removeControl(this.fileTypeConfigs[index].dataKey);
  //       this.fileTypeConfigs.splice(index, 1);
  //       break;

  //     case "View":
  //       this._spinner.show();
  //       this.dialogService.open(FileViewerComponent, {
  //         header: 'File Viewer',
  //         width: '50%',
  //         height: '100%',
  //         contentStyle: { overflow: 'auto' },
  //         baseZIndex: 10000,
  //         styleClass: 'fileViewerPopup',
  //         data: {
  //           url: URL.createObjectURL(fileUploader.files[index]),
  //           name: fileUploader.files[index].name,
  //           type: fileUploader.files[index].fileType
  //         }
  //       });
  //   }
  // }

  // onUploadClick(event: any, fileUploader: any) {
  //   if (fileUploader.msgs.length) {
  //     this._toaster.showWarn(this._translation.getTranslation(CONSTANTS.fileUploadWarning));
  //     return;
  //   }

  //   setTimeout(() => {
  //     let button: any = this.document.querySelector('[ng-reflect-label="Upload"]')?.children[0];
  //     button.disabled = false;
  //     button.classList.remove('p-disabled');
  //   })

  //   this.onUpload.emit({
  //     files: event.files,
  //     uploader: fileUploader
  //   });
  // }

}
