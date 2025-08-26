import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';

@Component({
  selector: 'm-payment-response',
  templateUrl: './payment-response.component.html',
  styleUrl: './payment-response.component.scss'
})
export class MPaymentResponseComponent implements OnInit {
  responseStatus!: string;
  sessionId!: string;
  responseData: any;
  buttonLabel!: string;
  responseHeader!: string;
  visible: boolean = false;

  constructor(
    _route: ActivatedRoute,
    private _router: Router,
    private _store: StorageService,
    private _http: AppointmentApiService
  ) {
    this.sessionId = this._store.get('sessionId');
    _route.params.subscribe((params: any) => {
      this.responseStatus = params.type;
    });
    this.buttonLabel = this.responseStatus === 'success' ? 'View Appointments' : 'Try Again';
    this.responseHeader = this.responseStatus === 'success' ? 'Payment Successful' : 'Payment Failed';
  }

  ngOnInit(): void {
    if (this.responseStatus && this.responseStatus) this.paymentResponse();
  }

  paymentResponse() {
    const payload = {
      sessionId: this.sessionId
    }
    this._http.paymentSuccess(payload).subscribe({
      next: (res: any) => {
        if (res.data) {
          this.responseData = {
            transactionId: res.data.transactionId,
            name: res.data?.name,
            email: res.data?.email,
            paymentType: res.data?.paymentType,
            amount: res.data?.amount
          };
          this.visible = true;
        };
      }
    });
  }

  onHide() {
    this.visible = false;
    this.redirect();
  }

  redirect() {
    const routeUrl = this.responseStatus === 'success' ? 'main/appointments' : 'main/appointments/doctors';
    this._router.navigate([routeUrl]);
  }

}
