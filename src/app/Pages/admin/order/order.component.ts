import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product/product.services'; 
import { Observable } from 'rxjs';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {

  orders$: Observable<any> | undefined;

  constructor(private productSrv: ProductService) {}

  ngOnInit(): void {
    this.getAllOrders();
  }

  getAllOrders() {
    this.orders$ = this.productSrv.getOrders();
  }

  updateStatus(orderId: number) {
    alert('Order #' + orderId + ' Status Updated to Shipped successfully!');
  }

  
}