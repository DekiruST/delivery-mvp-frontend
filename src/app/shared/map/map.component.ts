import { Component, Input, OnInit, OnChanges, SimpleChanges, ElementRef } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  standalone: true,
  template: `<div class="map" style="height:340px;border-radius:16px;"></div>`
})
export class MapComponent implements OnInit, OnChanges {
  @Input() center?: {lat:number,lng:number};
  @Input() markers: {lat:number,lng:number,label?:string}[] = [];
  private map?: L.Map;
  private layerGroup = L.layerGroup();

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.map = L.map(this.el.nativeElement.querySelector('.map'));
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(this.map);
    this.layerGroup.addTo(this.map);
    this.recenter();
    this.renderMarkers();
  }

  ngOnChanges(ch: SimpleChanges) {
    if (this.map) { this.recenter(); this.renderMarkers(); }
  }

  private recenter() {
    if (!this.map || !this.center) return;
    this.map.setView([this.center.lat, this.center.lng], 14);
  }

  private renderMarkers() {
    this.layerGroup.clearLayers();
    this.markers.forEach(m => L.marker([m.lat, m.lng]).addTo(this.layerGroup).bindPopup(m.label || ''));
  }
}
