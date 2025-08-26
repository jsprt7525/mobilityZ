import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { AuthURL, commonUrls } from '../../../../core/helpers/config';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MAuthApiService {

  constructor(private http: HttpClient) { }

  // appInitialize() {       //APi to fetch application basic settings and information. 
  //   const apiEndpoint = AppInitialize.initializeData; 
  //   return 
  //   )
  // }

  login(payload: any) {       //APi to login 
    const apiEndpoint = AuthURL.login;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  signUp(payload: any) {       //APi to Signup. 
    const apiEndpoint = AuthURL.signUp;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  forgotPassword(payload: any) {       //APi to create forgot password.
    const apiEndpoint = AuthURL.forgotPassword;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  verifyOtp(payload: any) {       //APi to create forgot password.
    const apiEndpoint = AuthURL.verifyOtp;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  changePassword(payload: any) {       //APi to create change password
    const apiEndpoint = AuthURL.changePassword;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  onChangePasswordForForgot(payload: any) {       //APi to change password
    const apiEndpoint = AuthURL.forgotPasswordChange;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  employerSignup(payload: any) {        //Api to create employer
    const apiEndpoint = AuthURL.employerSignUp;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  twoFactorAuthentication(payload: any) {       //APi for two factor authentication
    const apiEndpoint = AuthURL.twoFactorAuthentication;
    return this.http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  getAllNotifications(id:string) {
    //APi to get all Notifications for group chat
    const apiEndpoint = commonUrls.getAllNotifications(id);
    return this.http.get(apiEndpoint);
  }

  onLogout() {        //logout api
    const apiEndpoint = AuthURL.logout;
    return this.http.get(apiEndpoint)
  }

}