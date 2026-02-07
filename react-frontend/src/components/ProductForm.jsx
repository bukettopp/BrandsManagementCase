import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { productService } from '../services/productService';
import LoadingSpinner from './LoadingSpinner';
import './ProductForm.css';

const ProductForm = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    stock: '',
    price: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isEditMode) {
      loadProduct();
    }

    // Admin kontrolü
    if (!isAdmin()) {
      alert('Bu işlem için yetkiniz bulunmamaktadır');
      navigate('/products');
    }
  }, [id, isEditMode, isAdmin, navigate]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const product = await productService.getById(id);
      setFormData({
        name: product.name || '',
        stock: product.stock?.toString() || '',
        price: product.price?.toString() || '',
      });
    } catch (err) {
      setErrorMessage('Ürün bilgileri yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Ürün adı gereklidir';
    } else if (formData.name.trim().length < 5) {
      newErrors.name = 'Ürün adı en az 5 karakter olmalıdır';
    } else if (formData.name.trim().length > 150) {
      newErrors.name = 'Ürün adı en fazla 150 karakter olabilir';
    }

    const stock = parseInt(formData.stock);
    if (!formData.stock || isNaN(stock)) {
      newErrors.stock = 'Stok miktarı gereklidir';
    } else if (stock < 0) {
      newErrors.stock = 'Stok miktarı negatif olamaz';
    }

    const price = parseFloat(formData.price);
    if (!formData.price || isNaN(price)) {
      newErrors.price = 'Fiyat gereklidir';
    } else if (price < 0) {
      newErrors.price = 'Fiyat negatif olamaz';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const productData = {
        name: formData.name.trim(),
        stock: parseInt(formData.stock),
        price: parseFloat(formData.price),
      };

      if (isEditMode) {
        productData.id = id;
        await productService.update(productData);
        showToast('Ürün başarıyla güncellendi!', 'success');
      } else {
        await productService.create(productData);
        showToast('Ürün başarıyla oluşturuldu!', 'success');
      }

      setTimeout(() => {
        navigate('/products');
      }, 1000);
    } catch (err) {
      const errorMsg = err.response?.status === 401 || err.response?.status === 403
        ? 'Bu işlem için yetkiniz bulunmamaktadır'
        : err.response?.data?.message || 
          err.response?.data?.Message ||
          `Ürün ${isEditMode ? 'güncellenirken' : 'oluşturulurken'} bir hata oluştu`;
      
      setErrorMessage(errorMsg);
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Hata mesajını temizle
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  if (loading && isEditMode && !formData.name) {
    return <LoadingSpinner fullScreen={false} />;
  }

  return (
    <div className="product-form-container">
      <div className="product-form-card">
        <h2>{isEditMode ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}</h2>

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Ürün Adı</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
              placeholder="Ürün adını giriniz (5-150 karakter)"
              disabled={loading}
            />
            {errors.name && (
              <span className="field-error">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stok Miktarı</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className={errors.stock ? 'error' : ''}
              placeholder="Stok miktarını giriniz"
              min="0"
              disabled={loading}
            />
            {errors.stock && (
              <span className="field-error">{errors.stock}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="price">Fiyat (₺)</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className={errors.price ? 'error' : ''}
              placeholder="Fiyatı giriniz"
              min="0"
              step="0.01"
              disabled={loading}
            />
            {errors.price && (
              <span className="field-error">{errors.price}</span>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/products')}
              disabled={loading}
            >
              İptal
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading
                ? (isEditMode ? 'Güncelleniyor...' : 'Oluşturuluyor...')
                : (isEditMode ? 'Güncelle' : 'Oluştur')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
