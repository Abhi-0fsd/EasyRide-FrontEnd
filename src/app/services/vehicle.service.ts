import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VehicleDto } from '../models/vehicleDto.model';
import { APIResponse } from '../models/apiResponse';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private http: HttpClient) { }

  apiUrl = "http://localhost:8080/api/vehicle";

  // Get All
  getAllVehicle(): Observable<VehicleDto[]> {
    return this.http.get<VehicleDto[]>(this.apiUrl);
  }

  //get vehicle by id
  getVehicleById(id: number): Observable<APIResponse> {
    return this.http.get<APIResponse>(`${this.apiUrl}/${id}`);
  }

  // Add
  addNewVehicle(formData: FormData): Observable<VehicleDto> {
    return this.http.post<VehicleDto>(this.apiUrl, formData);
  }

  // Update
  updateVehicle(vehicle: VehicleDto): Observable<APIResponse> {
    return this.http.put<APIResponse>(
      `${this.apiUrl}/${vehicle.vehicleId}`,
      vehicle
    );
  }

  // Delete
  deleteVehicle(vehicleId: number): Observable<APIResponse> {
    return this.http.delete<APIResponse>(
      `${this.apiUrl}/${vehicleId}`
    );
  }


}
