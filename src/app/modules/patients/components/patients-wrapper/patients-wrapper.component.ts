import { Component } from '@angular/core';
import { SocketService } from '../../../../shared/services/socket/socket.service';

@Component({
  selector: 'm-patients-wrapper',
  templateUrl: './patients-wrapper.component.html',
  styleUrl: './patients-wrapper.component.scss'
})
export class PatientsWrapperComponent {
  constructor(private _socket: SocketService ) {}

}
