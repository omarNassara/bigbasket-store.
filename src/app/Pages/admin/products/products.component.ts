import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product/product.services'; 

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  isSidePanelVisible: boolean = false;

  productObj: any = {
    id: 0,
    title: '',        
    price: 0,        
    description: '',
    category: '',     
    image: '',        
  };

  categoryList: any[] = [];
  ProductsList: any[] = [];

  productSrv = inject(ProductService);

  ngOnInit(): void {
    this.getProducts();
    this.getAllCategory();
  }

  getProducts() {
    this.productSrv.getProducts().subscribe((res: any) => {
      this.ProductsList = res; 
    });
  }

  getAllCategory() {
    this.categoryList = [
      { categoryId: 1, categoryName: "men's clothing" },
      { categoryId: 2, categoryName: "jewelery" },
      { categoryId: 3, categoryName: "electronics" },
      { categoryId: 4, categoryName: "women's clothing" }
    ];
  }

  onUpdate(){
    this.productSrv.updateProduct(this.productObj).subscribe((res: any) => {
      debugger;
      if (res && res.id) {
        alert('Product Update Successfully!');
        this.getProducts();
        this.closeSidePanel(); 
      } else {
        alert('Something went wrong');
      }
    });
  }


  onDelete(id: number) {
    const isDelete = confirm("Are you sure you want to delete this product?");
    if (isDelete) {
      this.productSrv.deleteProduct(id).subscribe((res: any) => {
        debugger;
        if (res) {
          alert("Product Deleted Successfully!");
          this.getProducts(); 
        } else {
          alert("Something went wrong");
        }
      });
    }
  }

   onSave() {
    this.productSrv.saveProduct(this.productObj).subscribe((res: any) => {
      debugger;
      if (res && res.id) {
        alert('Product Created Successfully!');
        this.getProducts();
        this.closeSidePanel(); 
      } else {
        alert('Something went wrong');
      }
    });
  }

  onEdit(item: any) {
    this.productObj = item;
    this.openSidePanel(); 
  }

  openSidePanel() {
    this.isSidePanelVisible = true;
  }

  closeSidePanel() {
    this.isSidePanelVisible = false;
  }
}