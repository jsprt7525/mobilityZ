import { CommonModule } from '@angular/common';
import { inject, NgModule } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { MBaseComponent } from './components/base/base.component';
import { LayoutRoutingModule } from './layout-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { StorageService } from '../../core/services/storage/storage.service';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { StorageKeys } from '../../core/utils/storage-keys';
import { SocketService } from '../../shared/services/socket/socket.service';
import { environment } from '../../../environments/environment';
import { RingingComponent } from '../../shared/services/ringing/ringing.component';
import { VideoCallComponent } from '../../shared/components/video-calling/video-call/video-call.component';
import { CryptoService } from '../../core/services/crypto/crypto.service';

const config: SocketIoConfig = { 
  url: environment.socketURl,
  options: {query: { userId: getUserId()}  }
};

@NgModule({
  declarations: [
    MBaseComponent,
    HeaderComponent,
    SidebarComponent,
    RingingComponent
  ],
  imports: [
    CommonModule,
    LayoutRoutingModule,
    SharedModule,
    VideoCallComponent,
    SocketIoModule.forRoot(config)
  ],
  providers:[StorageService,SocketService,DynamicDialogRef,DialogService]
})
export class LayoutModule { }

export function getUserId() {
  let data: any = JSON.parse(sessionStorage.getItem(StorageKeys.userInfo) as any);
  if(data == null) return;     // In case when no data found on route navigations
  if(data !== undefined) {
    const id = new CryptoService().decrypt(data).userId;
    return id;
  } else getUserId();
}