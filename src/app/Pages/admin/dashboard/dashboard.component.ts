import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product/product.services';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit, AfterViewInit {
  totalProducts: number = 0;
  totalCategories: number = 0;
  totalOrders: number = 0;
  isLoading: boolean = true;

  @ViewChild('salesChart') salesChartCanvas!: ElementRef;

  constructor(private productSrv: ProductService) {}

  ngOnInit(): void {
    this.getDashboardData();
  }

  ngAfterViewInit(): void {}

  getDashboardData() {
    forkJoin({
      products: this.productSrv.getProducts(),
      orders: this.productSrv.getOrders(),
    }).subscribe({
      next: (res: any) => {
        this.totalProducts = res.products ? res.products.length : 0;
        this.totalOrders = res.orders ? res.orders.length : 0;

        if (res.products && Array.isArray(res.products)) {
          const cats = res.products.map((p: any) => p.category);
          this.totalCategories = [...new Set(cats)].length;
        }

        this.isLoading = false;

        // الانتظار للحظة مع تفعيل الـ Canvas في الـ DOM قبل البدء بالرسم
        requestAnimationFrame(() => {
          this.initChart();
        });
      },
      error: (err) => {
        console.error('Dashboard API Error: ', err);
        this.isLoading = false;
      },
    });
  }

  initChart() {
    // جلب عنصر الـ Canvas من خلال الـ id لضمان الاستقرار في المكونات المستقلة
    const chartExist = document.getElementById('salesChart') as HTMLCanvasElement;
    if (!chartExist) return;

    const ctx = chartExist.getContext('2d');
    if (!ctx) return;

    // تدمير الـ Chart القديم إذا كان موجوداً لمنع حدوث تداخل أو تهنيج عند الريفرش
    const existingChart = Chart.getChart(chartExist);
    if (existingChart) {
      existingChart.destroy();
    }

    // رسم الرسم البياني الجديد بالكامل
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ["Men's Clothing", 'Jewelery', 'Electronics', "Women's Clothing"],
        datasets: [
          {
            label: 'Sales by Category ($)',
            data: [4200, 1850, 9400, 5100],
            backgroundColor: [
              'rgba(132, 194, 37, 0.7)', // الأخضر المميز لـ bigbasket
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 206, 86, 0.7)',
              'rgba(255, 99, 132, 0.7)',
            ],
            borderColor: [
              '#84c225',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(255, 99, 132, 1)',
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: 'top' },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }
}
