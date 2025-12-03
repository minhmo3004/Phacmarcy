import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  categories: string[] = [
    'Thuốc',
    'Thực phẩm chức năng',
    'Thiết bị y tế',
    'Chăm sóc làm đẹp',
    'Hỗ trợ tiêu hóa',
    'Sức khoẻ tim mạch'
  ];
}
