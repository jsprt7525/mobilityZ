import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MDocumentListComponent } from './document-list/document-list.component';
import { MDocumentWrapperComponent } from './document-wrapper/document-wrapper.component';

const routes: Routes = [
  {
    path: '',
    component: MDocumentWrapperComponent,
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      { path: 'list', component: MDocumentListComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DocumentsRoutingModule {}
