import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { productService } from '../services/productService';
import LoadingSpinner from './LoadingSpinner';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  

  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [stockFilter, setStockFilter] = useState('all'); 
  

  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc'); 

  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    loadProducts();
  }, [page, isAuthenticated, navigate]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [allProducts, searchTerm, minPrice, maxPrice, stockFilter, sortBy, sortOrder]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAll(page, size);
      const productsArray = Array.isArray(data.products) ? data.products : [];
      setAllProducts(productsArray);
      setProducts(productsArray);
      setTotalCount(data.totalProductCount || 0);
      setError('');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Ürünler yüklenirken bir hata oluştu';
      setError(errorMsg);
      showToast(errorMsg, 'error');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...allProducts];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filters
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        filtered = filtered.filter((product) => product.price >= min);
      }
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        filtered = filtered.filter((product) => product.price <= max);
      }
    }

    // Stock filter
    if (stockFilter === 'inStock') {
      filtered = filtered.filter((product) => product.stock > 0);
    } else if (stockFilter === 'outOfStock') {
      filtered = filtered.filter((product) => product.stock === 0);
    }

    // Sorting
    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'price':
          aValue = a.price || 0;
          bValue = b.price || 0;
          break;
        case 'stock':
          aValue = a.stock || 0;
          bValue = b.stock || 0;
          break;
        case 'date':
          aValue = new Date(a.createdDate || 0);
          bValue = new Date(b.createdDate || 0);
          break;
        case 'name':
        default:
          aValue = (a.name || '').toLowerCase();
          bValue = (b.name || '').toLowerCase();
          break;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    setProducts(filtered);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await productService.delete(id);
      showToast('Ürün başarıyla silindi', 'success');
      loadProducts();
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        showToast('Bu işlem için yetkiniz bulunmamaktadır', 'error');
      } else {
        showToast('Ürün silinirken bir hata oluştu', 'error');
      }
    }
  };

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
    setStockFilter('all');
    setSortBy('name');
    setSortOrder('asc');
  };

  const totalPages = Math.ceil(totalCount / size);
  const filteredCount = products.length;

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h1>Ürün Listesi</h1>
        <div className="header-actions">
          {isAdmin() && (
            <button
              className="btn-success"
              onClick={() => navigate('/products/new')}
            >
              Yeni Ürün Ekle
            </button>
          )}
          <button className="btn-secondary" onClick={logout}>
            Çıkış Yap
          </button>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Ara:</label>
          <input
            type="text"
            placeholder="Ürün adı ile ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label>Min Fiyat:</label>
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="filter-input"
            min="0"
            step="0.01"
          />
        </div>

        <div className="filter-group">
          <label>Max Fiyat:</label>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="filter-input"
            min="0"
            step="0.01"
          />
        </div>

        <div className="filter-group">
          <label>Stok:</label>
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tümü</option>
            <option value="inStock">Stokta Var</option>
            <option value="outOfStock">Stokta Yok</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sırala:</label>
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
            className="filter-select"
          >
            <option value="name-asc">Ad (A-Z)</option>
            <option value="name-desc">Ad (Z-A)</option>
            <option value="price-asc">Fiyat (Düşük-Yüksek)</option>
            <option value="price-desc">Fiyat (Yüksek-Düşük)</option>
            <option value="stock-asc">Stok (Düşük-Yüksek)</option>
            <option value="stock-desc">Stok (Yüksek-Düşük)</option>
            <option value="date-desc">Tarih (Yeni-Eski)</option>
            <option value="date-asc">Tarih (Eski-Yeni)</option>
          </select>
        </div>

        <button className="btn-clear" onClick={clearFilters}>
          Filtreleri Temizle
        </button>
      </div>

      {filteredCount !== allProducts.length && (
        <div className="filter-info">
          {filteredCount} ürün bulundu (Toplam: {allProducts.length})
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <LoadingSpinner fullScreen={false} />
      ) : products.length === 0 ? (
        <div className="empty-state">
          {allProducts.length === 0
            ? 'Henüz ürün bulunmamaktadır.'
            : 'Filtrelere uygun ürün bulunamadı.'}
        </div>
      ) : (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-details">
                    <span className="price">{product.price?.toFixed(2)} ₺</span>
                    <span className={`stock ${product.stock === 0 ? 'out-of-stock' : ''}`}>
                      Stok: {product.stock}
                    </span>
                  </div>
                  {product.createdDate && (
                    <p className="date">
                      Oluşturulma: {new Date(product.createdDate).toLocaleDateString('tr-TR')}
                    </p>
                  )}
                </div>
                <div className="product-actions">
                  <button
                    className="btn-info"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    Detay
                  </button>
                  {isAdmin() && (
                    <>
                      <button
                        className="btn-warning"
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                      >
                        Düzenle
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => handleDelete(product.id)}
                      >
                        Sil
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="btn-pagination"
              >
                Önceki
              </button>
              <span className="page-info">
                Sayfa {page + 1} / {totalPages} (Toplam: {totalCount})
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="btn-pagination"
              >
                Sonraki
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;
