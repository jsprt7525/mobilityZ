import { AfterViewInit, Component } from '@angular/core';
import { DialogService, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { SharedModule } from '../../shared.module';
import { ControlsService } from '../../services/controls/controls.service';

@Component({
  selector: 'm-preview-screenshot',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './preview-screenshot.component.html',
  styleUrl: './preview-screenshot.component.scss'
})
export class PreviewScreenshotComponent implements AfterViewInit{
  data: any = {};
  constructor(private _dialogData: DynamicDialogConfig,private _controls: ControlsService) {
    this.data = this._dialogData?.data;
  }
  ngAfterViewInit(): void {
    this.data = this._dialogData?.data;
  }

  onUpload() {   
    this._controls.screenshotData.next(this.data)
  }

  cancel() {
    this._controls.screenshotData.next(false)
  }
  
}
