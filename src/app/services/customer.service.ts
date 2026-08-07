import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CustomerDto } from '../models/customerDto.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private http: HttpClient) { }

   apiUrl = "http://localhost:8080/api/customer";

  getAllCustomers(): Observable<CustomerDto[]> {
    return this.http.get<CustomerDto[]>(this.apiUrl);
  }

  addCustomer(customer: CustomerDto): Observable<CustomerDto> {
    return this.http.post<CustomerDto>(this.apiUrl, customer);
  }

  updateCustomer(customer: CustomerDto): Observable<CustomerDto> {
    return this.http.put<CustomerDto>(
      `${this.apiUrl}/${customer.customerId}`,
      customer
    );
  }

  deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}