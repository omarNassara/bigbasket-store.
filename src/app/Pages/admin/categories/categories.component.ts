import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ProductService } from '../../../services/product/product.services';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  products$: Observable<any> | undefined;

  constructor(private prodYcrSrv: ProductService) {
    this.products$ = this.prodYcrSrv.getProducts().pipe(
      map((item: any) => {
        if (Array.isArray(item)) {
          return [...new Set(item.map((prod: any) => prod.category))];
        }
        return item;
      }),
    );
  }

  ngOnInit(): void {}
}
