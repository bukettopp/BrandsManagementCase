# Brands Management System - Frontend

## 📋 Genel Bakış

Bu proje, Brands Management System'in React tabanlı frontend uygulamasıdır. Modern React teknolojileri kullanılarak geliştirilmiştir.

## 🚀 Hızlı Başlangıç

### Gereksinimler

- Node.js 20+ 
- npm veya yarn

### Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development server'ı başlat
npm run dev

# Production build
npm run build

# Build'i preview et
npm run preview
```

## 📁 Proje Yapısı

```
src/
├── components/          # React bileşenleri
│   ├── Login.jsx       # Giriş sayfası
│   ├── Register.jsx     # Kayıt sayfası
│   ├── ProductList.jsx # Ürün listesi
│   ├── ProductForm.jsx  # Ürün formu (ekleme/düzenleme)
│   ├── ProductDetail.jsx # Ürün detayı
│   ├── ProtectedRoute.jsx # Route koruması
│   ├── LoadingSpinner.jsx # Yükleme göstergesi
│   └── Toast.jsx        # Bildirim komponenti
├── context/            # Context API
│   ├── AuthContext.jsx # Authentication context
│   └── ToastContext.jsx # Toast context
├── services/           # API servisleri
│   ├── api.js          # Axios instance
│   ├── authService.js  # Auth servisleri
│   └── productService.js # Product servisleri
├── App.jsx             # Ana uygulama
└── main.jsx            # Entry point
```

## 🎨 Özellikler

- ✅ JWT tabanlı authentication
- ✅ Rol bazlı yetkilendirme
- ✅ Form validasyonu
- ✅ Ürün CRUD işlemleri
- ✅ Filtering ve sorting
- ✅ Pagination
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling

## 🔧 Yapılandırma

### API Base URL

`src/services/api.js` dosyasında API base URL'ini değiştirebilirsiniz:

```javascript
const API_BASE_URL = 'http://localhost:5298/api';
```

## 📦 Bağımlılıklar

- **react**: ^19.2.0
- **react-dom**: ^19.2.0
- **react-router-dom**: ^7.12.0
- **axios**: ^1.13.2






