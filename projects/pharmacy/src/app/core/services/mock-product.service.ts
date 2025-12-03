import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class MockProductService {
  getBestSellingProducts(): Observable<Product[]> {
    return of([
      {
        id: '1',
        title: 'Cetirizin Stada 10mg - Hộp 100 viên',
        price: 250000,
        image: 'assets/images/products/cetirizin.jpg',
        categoryId: '1',
        inStock: true
      },
      {
        id: '2',
        title: 'Spasmaverine Stada 40mg - Hộp 100 viên',
        price: 305000,
        image: 'assets/images/products/spasmaverine.jpg',
        categoryId: '5',
        inStock: true
      },
      {
        id: '3',
        title: 'Zincomin Stada 20ml - Hộp 30 ống',
        price: 286000,
        image: 'assets/images/products/zincomin.jpg',
        categoryId: '2',
        inStock: true
      },
      {
        id: '4',
        title: 'Paracetamol Stada 500mg - Hộp 100 viên',
        price: 212000,
        image: 'assets/images/products/paracetamol.jpg',
        categoryId: '8',
        inStock: true
      },
      {
        id: '5',
        title: 'Omega 3-6-9 Stada 1000mg - Hộp 60 viên',
        price: 318000,
        image: 'assets/images/products/omega.jpg',
        categoryId: '2',
        inStock: true
      }
    ]);
  }

  getProductById(id: string): Observable<Product> {
    const products = [
      {
        id: '1',
        title: 'Cetirizin Stada 10mg - Hộp 100 viên',
        price: 250000,
        image: 'assets/images/products/cetirizin.jpg',
        categoryId: '1',
        inStock: true
      }
    ];
    const product = products.find(p => p.id === id);
    return of(product || products[0]);
  }
}
