import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { SocketService } from '../../core/services/socket.service';
import { GeolocationService } from '../../core/services/geolocation.service';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { MapComponent } from '../../shared/map/map.component';
import { lastValueFrom } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-delivery',
  imports: [ButtonModule, TableModule, MapComponent],
  template: `
  <div class="p-3">
    <h2>Panel Delivery</h2>
    <app-map [center]="center" [markers]="center ? [center] : []"></app-map>

    <div class="mt-3">
      <button pButton label="Enviar ubicación ahora" (click)="pushNow()"></button>
    </div>

    <p-table [value]="packages" class="mt-3">
      <ng-template pTemplate="header">
        <tr><th>ID</th><th>Dirección</th><th>Status</th><th>Acciones</th></tr>
      </ng-template>
      <ng-template pTemplate="body" let-p>
        <tr>
          <td>{{p.id}}</td>
          <td>{{p.address}}</td>
          <td>{{p.status}}</td>
          <td>
            <button pButton size="small" label="En tránsito" (click)="setStatus(p.id,'En transito')"></button>
            <button pButton size="small" label="Entregado" (click)="setStatus(p.id,'Entregado')"></button>
            <button pButton size="small" label="Regresado" (click)="setStatus(p.id,'Regresado')"></button>
          </td>
        </tr>
      </ng-template>
    </p-table>
  </div>`
})
export class DeliveryComponent implements OnInit, OnDestroy {
  center?: { lat: number; lng: number };
  packages: any[] = [];
  timer?: ReturnType<typeof setInterval>;

  constructor(
    private api: ApiService,
    private sockets: SocketService,
    private geo: GeolocationService
  ) {}

  async ngOnInit() {
    this.sockets.connect();
    this.packages = await lastValueFrom(this.api.myPackages());
    await this.refreshPosition();
    this.timer = setInterval(() => this.pushNow(), 10000);
  }

  ngOnDestroy() { if (this.timer) clearInterval(this.timer); }

  async refreshPosition() {
    try {
      const pos = await this.geo.getCurrentPosition();
      this.center = pos;
    } catch {}
  }

  async pushNow() {
    try {
      const pos = await this.geo.getCurrentPosition();
      this.center = pos;
      this.sockets.emitLocation(pos.lat, pos.lng);
      this.api.postLocation(pos.lat, pos.lng).subscribe();
    } catch (e) { console.log(e); }
  }

  setStatus(id: string, status: string) {
    this.api.setPackageStatus(id, status).subscribe(() => {
      this.api.myPackages().subscribe((list: any[]) => this.packages = list);
    });
  }
}
