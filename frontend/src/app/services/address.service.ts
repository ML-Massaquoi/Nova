import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DeliveryAddress } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  private apiUrl = 'http://localhost:8080/api/addresses';

  constructor(private http: HttpClient) { }

  getMyAddresses(): Observable<DeliveryAddress[]> {
    return this.http.get<DeliveryAddress[]>(this.apiUrl);
  }

  addAddress(address: DeliveryAddress): Observable<DeliveryAddress> {
    return this.http.post<DeliveryAddress>(this.apiUrl, address);
  }

  updateAddress(id: number, address: DeliveryAddress): Observable<DeliveryAddress> {
    return this.http.put<DeliveryAddress>(`${this.apiUrl}/${id}`, address);
  }

  deleteAddress(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
