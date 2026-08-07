import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VehicleDto } from '../models/vehicleDto.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerVehiclesService {

  private apiUrl = 'http://localhost:8080/api/vehicles';

  constructor(private http: HttpClient) { }

  // Get all available vehicles
  getAllVehicles(): Observable<VehicleDto[]> {
    return this.http.get<VehicleDto[]>(this.apiUrl);
  }

  // Get vehicle by id
  getVehicleById(id: number): Observable<VehicleDto> {
    return this.http.get<VehicleDto>(`${this.apiUrl}/${id}`);
  }

}