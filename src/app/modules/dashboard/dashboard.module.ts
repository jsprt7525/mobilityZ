import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardWrapperComponent } from './dashboard-wrapper/dashboard-wrapper.component';
import { DialogService } from 'primeng/dynamicdialog';
import { SharedModule } from '../../shared/shared.module';
import { MDashboardComponent } from './dashboard/dashboard.component';


@NgModule({
  declarations: [
    DashboardWrapperComponent,
    MDashboardComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedModule
  ],
  providers: [DialogService]
})
export class DashboardModule { }
