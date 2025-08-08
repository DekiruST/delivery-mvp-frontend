import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { SocketService } from '../../core/services/socket.service';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { MapComponent } from '../../shared/map/map.component';

@Component({
  standalone: true,
  selector: 'app-admin',
  imports: [ButtonModule, TableModule, DropdownModule, DialogModule, FormsModule, MapComponent],
  template: `
  <div class="p-3">
    <h2>Panel Admin</h2>
    <app-map [center]="center" [markers]="markers"></app-map>

    <p-table [value]="deliveries" class="mt-3" [paginator]="false">
      <ng-template pTemplate="header">
        <tr><th>Delivery</th><th>Status</th><th>Lat</th><th>Lng</th><th>Asignar</th></tr>
      </ng-template>
      <ng-template pTemplate="body" let-d>
        <tr>
          <td>{{d.username}}</td>
          <td>{{d.status}}</td>
          <td>{{d.lat?.toFixed(5)}}</td>
          <td>{{d.lng?.toFixed(5)}}</td>
          <td><button pButton size="small" label="Asignar" (click)="openAssign(d)"></button></td>
        </tr>
      </ng-template>
    </p-table>

    <p-dialog [(visible)]="assignVisible" header="Asignar paquete">
      <div class="p-fluid">
        <label>Paquete</label>
        <input [(ngModel)]="assignPackageId" placeholder="UUID del paquete" />
        <button pButton label="Asignar" (click)="assign()"></button>
      </div>
    </p-dialog>
  </div>`
})
export class AdminComponent implements OnInit {
  deliveries: any[] = [];
  markers: any[] = [];
  center = { lat: 20.674, lng: -100.311 };
  assignVisible = false;
  assignDeliveryId = '';
  assignPackageId = '';

  constructor(private api: ApiService, private sockets: SocketService) {}

  ngOnInit() {
    this.sockets.connect();
    this.refresh();
this.sockets.onDeliveriesUpdate().subscribe((list: any[]) => {
  this.deliveries = list;
  this.markers = list
    .filter((d: any) => d.lat && d.lng)
    .map((d: any) => ({ lat: d.lat, lng: d.lng, label: d.username }));
});
  }

  refresh() {
this.api.getDeliveries().subscribe((list: any[]) => {
  this.deliveries = list;
  this.markers = list
    .filter((d: any) => d.lat && d.lng)
    .map((d: any) => ({ lat: d.lat, lng: d.lng, label: d.username }));
});
  }

  openAssign(d: any) { this.assignVisible = true; this.assignDeliveryId = d.id; }
  assign() { this.api.assignPackage(this.assignPackageId, this.assignDeliveryId).subscribe(()=> this.assignVisible=false); }
}
