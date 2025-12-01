import { useState, useEffect } from 'react';
import { categoryAPI } from '../services/api.ts';
import type { Category } from '../types/index.ts';

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoryAPI.getAll();
      setCategories(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      await categoryAPI.create(newCategoryName);
      setNewCategoryName('');
      await fetchCategories();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create category');
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setEditingName(category.name);
  };

  const handleUpdate = async (id: number) => {
    if (!editingName.trim()) return;

    try {
      await categoryAPI.update(id, editingName);
      setEditingId(null);
      setEditingName('');
      await fetchCategories();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update category');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure? This will fail if the category has transactions.')) return;

    try {
      await categoryAPI.delete(id);
      await fetchCategories();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete category');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingName('');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">Error: {error}</p>
        <button onClick={fetchCategories}>Retry</button>
      </div>
    );
  }

  return (
    <div className="categories-page">
      <header className="page-header">
        <h1>📁 Categories</h1>
      </header>

      <div className="category-form-container">
        <form onSubmit={handleCreate} className="category-form">
          <input
            type="text"
            placeholder="New category name"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn btn-primary">
            Add Category
          </button>
        </form>
      </div>

      <div className="categories-list">
        {categories.length === 0 ? (
          <p className="empty-message">No categories yet. Create one above!</p>
        ) : (
          <ul className="category-items">
            {categories.map((category) => (
              <li key={category.id} className="category-item">
                {editingId === category.id ? (
                  <div className="category-edit">
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      className="input"
                      autoFocus
                    />
                    <div className="category-actions">
                      <button
                        onClick={() => handleUpdate(category.id)}
                        className="btn btn-success btn-sm"
                      >
                        ✓
                      </button>
                      <button onClick={handleCancel} className="btn btn-secondary btn-sm">
                        ✕
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="category-view">
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">
                      {category.trasactions?.length || 0} transactions
                    </span>
                    <div className="category-actions">
                      <button
                        onClick={() => handleEdit(category)}
                        className="btn btn-secondary btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Categories;
