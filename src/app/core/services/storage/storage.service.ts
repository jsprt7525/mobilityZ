import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { StorageKeys } from '../../utils/storage-keys';
import { CryptoService } from '../crypto/crypto.service';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  crypto = inject(CryptoService)

  selfAccountId: string = '';
  metaData: any;

  constructor(private _router: Router) { }

  getAuthToken() {
    return sessionStorage.getItem(StorageKeys.token);
  }

  getUserData() {
    return this.getEncryptedData(StorageKeys.userInfo);
  }

  getUserFullProfileData() {
    const data: any = this.get(StorageKeys.userprofile);
    return data;
  }

  getRole() {
    const data: any = this.getEncryptedData(StorageKeys.userInfo)
    return data?.role;
  }

  removeAuthToken() {
    sessionStorage.removeItem(StorageKeys.token);
  }

  saveAuthToken(token: any) {
    sessionStorage.setItem(StorageKeys.token, token);
  }

  updateAuthToken(token: string) {
    this.removeAuthToken();
    this.saveAuthToken(token);
  }

  setRefreshToken(token: string) {
    sessionStorage.setItem(StorageKeys.token, token);
  }

  setAgoraData(data: any) {
    const encryptedData = this.crypto.encrypt(data)
    sessionStorage.setItem(StorageKeys.agoraData, encryptedData)
  }

  getAgoraData() {
    let agora = sessionStorage.getItem(StorageKeys.agoraData)
    if(agora !== null ) {
      const data: any = this.crypto.decrypt(sessionStorage.getItem(StorageKeys.agoraData) as any)
      return data;
    }
  }

  setVideoStatus(data: string) {
    sessionStorage.setItem(StorageKeys.videoStatus, data);
  }

  getVideoStatus() {
    const data: any = sessionStorage.getItem(StorageKeys.videoStatus) || ''
    return data;
  }

  get(key: string) {
    return JSON.parse(sessionStorage.getItem(key) as any);
  }

  remove(key: string) {
    sessionStorage.removeItem(key);
  }

  clear() {
    sessionStorage.clear();
  }

  save(key: string, value: any) {
    sessionStorage.setItem(key, JSON.stringify(value));
  }

  setEncryptedData(key: string, value: any) {
    let res: any = this.crypto.encrypt(value)
    this.save(key, res);
  }

  getEncryptedData(key: string) {
    let res = this.get(key) ?? '';
    return this.crypto.decrypt(res)
  }
}
