import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Category } from '../../../core/models/category.model';
import { Product } from '../../../core/models/product.model';
import { MockCategoryService } from '../../../core/services/mock-category.service';
import { MockProductService } from '../../../core/services/mock-product.service';

@Component({
  selector: 'app-client-landing',
  templateUrl: './client-landing.component.html',
  styleUrls: ['./client-landing.component.scss']
})
export class ClientLandingComponent implements OnInit {
  categories: Category[] = [];
  products: Product[] = [];

  constructor(
    private categoryService: MockCategoryService,
    private productService: MockProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.getFeaturedCategories()
      .pipe(
        catchError(error => {
          console.error('Failed to load categories:', error);
          this.categories = [];
          return of([]);
        })
      )
      .subscribe(categories => this.categories = categories);
  }

  loadProducts(): void {
    this.productService.getBestSellingProducts()
      .pipe(
        catchError(error => {
          console.error('Failed to load products:', error);
          this.products = [];
          return of([]);
        })
      )
      .subscribe(products => this.products = products);
  }

  onBuyClick(): void {
    this.router.navigate(['/purchase']);
  }

  onCategoryClick(category: Category): void {
    this.router.navigate(['/category', category.id]);
  }

  onProductClick(product: Product): void {
    this.router.navigate(['/product', product.id]);
  }
}
