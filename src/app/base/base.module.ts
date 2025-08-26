import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { BaseRoutingModule } from './base-routing.module';
import { MBaseComponent } from './base.component';


@NgModule({
  declarations: [
    MBaseComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    BaseRoutingModule,
    ToastModule
  ]
})
export class BaseModule { }
