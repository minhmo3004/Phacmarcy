export interface Category {
  id: string;
  title: string;
  count: number;
  iconClass: string;
  description?: string;
  parentId?: string;
}
