import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { productService } from '../services/productService';
import LoadingSpinner from './LoadingSpinner';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productService.getById(id);
      setProduct(data);
      setError('');
    } catch (err) {
      setError('Ürün detayları yüklenirken bir hata oluştu');
      console.error('Error loading product:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <LoadingSpinner fullScreen={false} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="error-message">{error || 'Ürün bulunamadı'}</div>
        <button className="btn-secondary" onClick={() => navigate('/products')}>
          Ürün Listesine Dön
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <h2>Ürün Detayı</h2>

        <div className="product-detail-info">
          <div className="detail-row">
            <span className="detail-label">Ürün Adı:</span>
            <span className="detail-value">{product.name}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Fiyat:</span>
            <span className="detail-value price">{product.price?.toFixed(2)} ₺</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Stok Miktarı:</span>
            <span className={`detail-value stock ${product.stock === 0 ? 'out-of-stock' : ''}`}>
              {product.stock} adet
            </span>
          </div>

          {product.description && (
            <div className="detail-row">
              <span className="detail-label">Açıklama:</span>
              <span className="detail-value">{product.description}</span>
            </div>
          )}
        </div>

        <div className="product-detail-actions">
          <button className="btn-secondary" onClick={() => navigate('/products')}>
            Geri Dön
          </button>
          {isAdmin() && (
            <button
              className="btn-warning"
              onClick={() => navigate(`/products/edit/${id}`)}
            >
              Düzenle
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
