import { Routes } from '@angular/router';
import { LoginComponent } from './Pages/admin/login/login.component';
import { LayoutComponent } from './Pages/admin/layout/layout.component';
import { ProductsComponent } from './Pages/admin/products/products.component';
import { CategoriesComponent } from './Pages/admin/categories/categories.component';
import { OrderComponent } from './Pages/admin/order/order.component';
import { DashboardComponent } from './Pages/admin/dashboard/dashboard.component';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '', 
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
      },

      {
        path: 'products',
        component: ProductsComponent,
      },
      {
        path: 'categories',
        component: CategoriesComponent,
      },

      {
        path: 'orders',
        component: OrderComponent,
      },
    ],
  },
];
