import { Injectable } from '@angular/core';
import CryptoES from 'crypto-es';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {

  constructor() { }

  key = CryptoES.enc.Utf8.parse('1203199320052021');
  iv = CryptoES.enc.Utf8.parse('1203199320052021');

  encrypt(data: any): any {
    const encrypted = CryptoES.AES.encrypt(
      CryptoES.enc.Utf8.parse(JSON.stringify(data)),
      this.key,
      {
        iv: this.iv,
        mode: CryptoES.mode.CBC,
        padding: CryptoES.pad.Pkcs7,
      }
    ).toString();
    return encrypted;
  }

  decrypt(encryptedMessage: string): any {
    const encryptedBase64 = CryptoES.enc.Base64.parse(encryptedMessage);
    let decrypt = CryptoES.AES.decrypt(encryptedMessage, this.key, {
      iv: this.iv,
      mode: CryptoES.mode.CBC,
      padding: CryptoES.pad.Pkcs7,
    }).toString(CryptoES.enc.Utf8);
    const decryptedText = JSON.parse(decrypt);
    return decryptedText;
  }
}
