import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { redirectionGuard } from '../../core/guards/redirection/redirection.guard';
import { MAuthenticationComponent } from './authentication.component';
import { MEmployerFormComponent } from './components/employer-form/employer-form.component';
import { MForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { MLoginComponent } from './components/login/login.component';
import { MSignupComponent } from './components/signup/signup.component';
import { MAuthChangePasswordComponent } from './components/auth-change-password/auth-change-password.component';
import { MLandingComponent } from './components/landing/landing.component';
import { MProvidersFormComponent } from './components/providers-form/providers-form.component';
import { DoctorNewPasswordComponent } from './components/doctor-new-password/doctor-new-password.component';
import { adminGuard } from '../../core/guards/admin/admin.guard';

const routes: Routes = [
  {
    path: '', component: MAuthenticationComponent,
    canActivate: [redirectionGuard],
    children: [
      { path: '', component: MLandingComponent, canActivate: [adminGuard] },
      { path: 'login', component: MLoginComponent },
      { path: 'signup', component: MSignupComponent },
      { path: 'forgot', component: MForgotPasswordComponent },
      { path: 'employer', component: MEmployerFormComponent },
      { path: 'change-password', component: MAuthChangePasswordComponent },
      { path: 'providers', component: MProvidersFormComponent },
      { path: 'set-password/:id', component: DoctorNewPasswordComponent },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule { }
