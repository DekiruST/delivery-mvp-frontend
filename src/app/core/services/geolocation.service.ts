import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GeolocationService {
  getCurrentPosition(): Promise<{lat:number,lng:number}> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject('Geolocation not supported');
      navigator.geolocation.getCurrentPosition((pos) => {
        resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      }, reject, { enableHighAccuracy: true });
    });
  }
}
