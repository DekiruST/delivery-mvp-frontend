import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  getDeliveries() { return this.http.get<any[]>(`${environment.apiUrl}/deliveries`); }
  postLocation(lat: number, lng: number) { return this.http.post(`${environment.apiUrl}/deliveries/location`, { lat, lng }); }
  myPackages() { return this.http.get<any[]>(`${environment.apiUrl}/packages/mine`); }
  setPackageStatus(id: string, status: string) { return this.http.patch(`${environment.apiUrl}/packages/${id}/status`, { status }); }
  assignPackage(packageId: string, deliveryUserId: string) { return this.http.post(`${environment.apiUrl}/packages/assign`, { packageId, deliveryUserId }); }
}
