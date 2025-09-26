export interface Category {
  categoryId: number;
  name: string;
  description?: string;
  userId: number;
  username: string;
}

export interface CategoryFormData {
  name: string;
  description: string;
}