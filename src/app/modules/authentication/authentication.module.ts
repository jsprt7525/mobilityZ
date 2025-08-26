import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AuthenticationRoutingModule } from './authentication-routing.module';
import { MLoginComponent } from './components/login/login.component';
import { MSignupComponent } from './components/signup/signup.component';
import { MEmployerFormComponent } from './components/employer-form/employer-form.component';
import { MAuthenticationComponent } from './authentication.component';
import { MAuthWrapperComponent } from './components/auth-wrapper/auth-wrapper.component';
import { DialogService } from 'primeng/dynamicdialog';
import { MForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { MAuthChangePasswordComponent } from './components/auth-change-password/auth-change-password.component';
import { MProvidersFormComponent } from './components/providers-form/providers-form.component';
import { DoctorNewPasswordComponent } from './components/doctor-new-password/doctor-new-password.component';

@NgModule({
  declarations: [
    MLoginComponent,
    MSignupComponent,
    MAuthenticationComponent,
    MEmployerFormComponent,
    MAuthWrapperComponent,
    MForgotPasswordComponent,
    MAuthChangePasswordComponent,
    MProvidersFormComponent,
    DoctorNewPasswordComponent
  ],
  imports: [
    CommonModule,
    AuthenticationRoutingModule,
    SharedModule
  ],
  providers: [DialogService]     //Ng prime dialog services
})
export class AuthenticationModule { }
