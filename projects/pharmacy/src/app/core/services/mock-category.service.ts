import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class MockCategoryService {
  getFeaturedCategories(): Observable<Category[]> {
    return of([
      { id: '1', title: 'Thuốc kháng sinh', count: 52, iconClass: 'antibiotic' },
      { id: '2', title: 'Vitamin và khoáng chất', count: 113, iconClass: 'vitamin' },
      { id: '3', title: 'Sức khỏe tim mạch', count: 23, iconClass: 'heart' },
      { id: '4', title: 'Tăng sức đề kháng, miễn dịch', count: 38, iconClass: 'immunity' },
      { id: '5', title: 'Hỗ trợ tiêu hóa', count: 68, iconClass: 'digestion' },
      { id: '6', title: 'Sinh lý - Nội tiết tố', count: 42, iconClass: 'hormone' },
      { id: '7', title: 'Dinh dưỡng', count: 97, iconClass: 'nutrition' },
      { id: '8', title: 'Hỗ trợ điều trị', count: 125, iconClass: 'treatment' },
      { id: '9', title: 'Giải pháp làm đẹp', count: 88, iconClass: 'beauty' },
      { id: '10', title: 'Chăm sóc da mặt', count: 187, iconClass: 'skincare' },
      { id: '11', title: 'Hỗ trợ làm đẹp', count: 22, iconClass: 'cosmetic' },
      { id: '12', title: 'Hỗ trợ tình dục', count: 41, iconClass: 'sexual-health' }
    ]);
  }

  getCategoryById(id: string): Observable<Category> {
    const categories = [
      { id: '1', title: 'Thuốc kháng sinh', count: 52, iconClass: 'antibiotic' },
      { id: '2', title: 'Vitamin và khoáng chất', count: 113, iconClass: 'vitamin' }
    ];
    const category = categories.find(c => c.id === id);
    return of(category || categories[0]);
  }
}
