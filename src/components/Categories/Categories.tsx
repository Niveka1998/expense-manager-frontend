import React, { useState, useEffect } from 'react';
import BaseLayout from '../Common/BaseLayout';
import { categoryAPI } from '../../services/categoryApi';
import { Category, CategoryFormData } from '../../types/category';
import {Expense} from '../../types/expense';
import './Categories.css';


const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryAPI.getAllCategories();
      setCategories(data);
    } catch (err: any) {
      setError('Error fetching categories: ' + err.message);
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await categoryAPI.updateCategory(editingCategory.categoryId, formData);
      } else {
        await categoryAPI.addCategory(formData);
      }
      setShowForm(false);
      setEditingCategory(null);
      setFormData({ name: '', description: ''});
      fetchCategories();
    } catch (err: any) {
      setError('Error saving category: ' + err.message);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await categoryAPI.deleteCategory(id);
        fetchCategories();
      } catch (err: any) {
        setError('Error deleting category: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
  };

  if (loading) {
    return (
      <BaseLayout title="Categories Management">
        <div className="page-content">
          <div className="loading">Loading categories...</div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout title="Categories Management">
      <div className="page-content">
        <div className="categories-container">
          <div className="categories-header">
            <h1>Expense Categories</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn-primary"
            >
              + Add New Category
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {showForm && (
            <div className="category-form-container">
              <h2>{editingCategory ? 'Edit Category' : 'Create New Category'}</h2>
              <form onSubmit={handleSubmit} className="category-form">
                <div className="form-group">
                  <label htmlFor="name">Category Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    placeholder="e.g., Groceries, Entertainment, Utilities"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Optional description for this category"
                    rows={3}
                  />
                </div>

               

                <div className="form-actions">
                  <button type="button" onClick={handleCancel} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingCategory ? 'Update Category' : 'Create Category'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="categories-grid">
            {categories.length === 0 ? (
              <div className="empty-state">
                <h3>No categories yet</h3>
                <p>Create your first category to start organizing expenses!</p>
                <button 
                  onClick={() => setShowForm(true)} 
                  className="btn-primary"
                >
                  Create Your First Category
                </button>
              </div>
            ) : (
              categories.map(category => (
                <div 
                  key={category.categoryId} 
                  className="category-card"
                  style={{ borderLeftColor: '#667eea' }}
                >
                  <div className="category-header">
                    <h3>{category.name}</h3>
                    <div 
                      className="category-color"
                      style={{ backgroundColor:'#667eea' }}
                    ></div>
                  </div>
                  
                  {category.description && (
                    <p className="category-description">{category.description}</p>
                  )}
                  
                
                  
                  <div className="category-actions">
                    <button 
                      onClick={() => handleEdit(category)}
                      className="btn-secondary"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(category.categoryId)}
                      className="btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Categories;