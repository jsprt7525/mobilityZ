import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MVideoWrapperComponent } from './components/video-wrapper/video-wrapper.component';
import { MVideoCallsComponent } from './components/video-calls/video-calls.component';

const routes: Routes = [
  {
    path: '', component: MVideoWrapperComponent,
     children: [
      { path: '', component: MVideoCallsComponent },
    ],
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VideoRoutingModule { }