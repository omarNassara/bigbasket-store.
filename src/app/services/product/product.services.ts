import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getCategory() {
    return this.http.get(this.apiUrl);
  }

  getProducts() {
    return this.http.get(this.apiUrl);
  }

  saveProduct(obj: any) {
    return this.http.post(this.apiUrl, obj);
  }

  updateProduct(obj: any) {
    return this.http.put(`https://fakestoreapi.com/products/${obj.id}`, obj);
  }

  deleteProduct(id: number) {
    return this.http.delete('https://fakestoreapi.com/products/' + id);
  }

  getOrders(): Observable<any> {
    return this.http.get('https://fakestoreapi.com/carts');
  }
}
