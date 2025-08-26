import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DocumentsRoutingModule } from './documents-routing.module';
import { MDocumentWrapperComponent } from './document-wrapper/document-wrapper.component';
import { SharedModule } from '../../shared/shared.module';
import { MDocumentListComponent } from './document-list/document-list.component';

@NgModule({
  declarations: [MDocumentWrapperComponent, MDocumentListComponent],
  imports: [CommonModule, DocumentsRoutingModule, SharedModule],
})
export class DocumentsModule {}
