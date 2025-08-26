import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapitalcasePipe } from './pipes/capitalcase.pipe';

@NgModule({
  declarations: [CapitalcasePipe],
  imports: [CommonModule],
  exports: [CapitalcasePipe]
})
export class CoreModule {}
