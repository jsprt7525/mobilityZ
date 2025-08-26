import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth/auth.guard';
import { MProfileWrapperComponent } from '../profile/components/profile-wrapper/profile-wrapper.component';
import { MBaseComponent } from './components/base/base.component';
import { ConsentGivenGuard } from '../../core/guards/consent-given/consent-given.guard';
import { VideoCallComponent } from '../../shared/components/video-calling/video-call/video-call.component';

const routes: Routes = [
  {
    path: '',
    component: MBaseComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        canActivate: [AuthGuard, ConsentGivenGuard],
        loadChildren: () =>
          import('../dashboard/dashboard.module').then(
            (m) => m.DashboardModule
          ),
      },
      {
        path: 'profile',
        canActivate: [AuthGuard],
        component: MProfileWrapperComponent,
        loadChildren: () =>
          import('../profile/profile.module').then((m) => m.ProfileModule),
      },
      {
        path: 'appointments',
        canActivate: [AuthGuard, ConsentGivenGuard],
        loadChildren: () =>
          import('../appointments/appointments.module').then(
            (m) => m.AppointmentsModule
          ),
      },
      {
        path: 'communication',
        canActivate: [AuthGuard, ConsentGivenGuard],
        loadChildren: () =>
          import('../communication/communication.module').then(
            (m) => m.CommunicationModule
          ),
      },
      {
        path: 'community',
        canActivate: [AuthGuard, ConsentGivenGuard],
        loadChildren: () =>
          import('../community/community.module').then(
            (m) => m.CommunityModule
          ),
      },
      {
        path: 'document',
        canActivate: [AuthGuard, ConsentGivenGuard],
        loadChildren: () =>
          import('../documents/documents.module').then(
            (m) => m.DocumentsModule
          ),
      },
      {
        path: 'doctor',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../doctors/doctors.module').then(
            (m) => m.DoctorsModule
          ),
      },
      {
        path: 'patient',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../patients/patients.module').then(
            (m) => m.PatientsModule
          ),
      },
      {
        path: 'requests',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../requests/requests.module').then(
            (m) => m.RequestsModule
          ),
      },
      {
        path: 'settings',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../global-settings/global-settings.module').then(
            (m) => m.GlobalSettingsModule
          ),
      },
      {
        path: 'feedback',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../feedback/feedback.module').then(
            (m) => m.FeedbackModule
          ),
      },
      {
        path: 'support',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../support/support.module').then(
            (m) => m.SupportModule
          ),
      },
      {
        path: 'video-call',
        component: VideoCallComponent
      },
      {
        path: 'video',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../video/video.module').then(
            (m) => m.VideoModule
          ),
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule { }
