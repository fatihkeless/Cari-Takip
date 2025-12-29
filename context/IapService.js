// src/context/IapService.js
import * as RNIap from 'react-native-iap';
import EventEmitter from 'eventemitter3';

class IapService extends EventEmitter {
  constructor() {
    super();

    if (!IapService.instance) {
      this.purchaseUpdateSub = null;
      this.purchaseErrorSub = null;
      this.listenersAdded = false;

      // Global callbackler (sayfalardan kaydedilecek)
      this.successCallback = null;
      this.errorCallback = null;

      this.initIAP();
      IapService.instance = this;
    }

    return IapService.instance;
  }

  async initIAP() {
    try {
      await RNIap.initConnection();
      await RNIap.flushFailedPurchasesCachedAsPendingAndroid();

      if (!this.listenersAdded) {
        // Tek global listener
        this.purchaseUpdateSub = RNIap.purchaseUpdatedListener(purchase => {
          // Öncelikle EventEmitter emit
          this.emit('success', purchase);

          // Sonra callback varsa çağır
          if (this.successCallback) this.successCallback(purchase);
        });

        this.purchaseErrorSub = RNIap.purchaseErrorListener(error => {
          this.emit('error', error);
          if (this.errorCallback) this.errorCallback(error);
        });

        this.listenersAdded = true;
      }
    } catch (e) {
      console.log('IAP INIT ERROR:', e);
    }
  }

  // Sayfadan callback kaydetmek için
  registerCallbacks({ success, error }) {
    if (success) this.successCallback = success;
    if (error) this.errorCallback = error;
  }

  endConnection() {
    if (this.purchaseUpdateSub) this.purchaseUpdateSub.remove();
    if (this.purchaseErrorSub) this.purchaseErrorSub.remove();
    RNIap.endConnection();
    this.listenersAdded = false;

    // Callbackleri sıfırla
    this.successCallback = null;
    this.errorCallback = null;
  }
}

export default new IapService();
