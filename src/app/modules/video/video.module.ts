import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MVideoCallsComponent } from './components/video-calls/video-calls.component';
import { MVideoWrapperComponent } from './components/video-wrapper/video-wrapper.component';
import { VideoRoutingModule } from './video-routing-module';
import { SharedModule } from "../../shared/shared.module";



@NgModule({
    declarations: [
        MVideoWrapperComponent,
        MVideoCallsComponent
    ],
    imports: [
        CommonModule,
        VideoRoutingModule,
        SharedModule
    ]
})
export class VideoModule { }
