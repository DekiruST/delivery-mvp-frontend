import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../environments/environment';
import { Observable, Subscriber } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket?: Socket;

  connect() {
    const token = localStorage.getItem('token') || '';
    this.socket = io(environment.socketUrl, { auth: { token } });
  }

onDeliveriesUpdate(): Observable<any[]> {
  return new Observable<any[]>((sub: Subscriber<any[]>) => {
    this.socket?.on('deliveries:update', (data: any[]) => sub.next(data));
    return () => this.socket?.off('deliveries:update');
  });
}

  emitLocation(lat: number, lng: number) {
    this.socket?.emit('location:update', { lat, lng });
  }
}
