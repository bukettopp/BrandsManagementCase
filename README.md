# Brands Management System

Brands Management System; modern yazılım mimarileri kullanılarak geliştirilmiş, ölçeklenebilir, güvenli ve modüler bir Ürün Yönetim Sistemi çözümüdür. Proje, kurumsal ihtiyaçlar gözetilerek **Clean Architecture** prensiplerine sadık kalınarak tasarlanmıştır.



## 🚀 Proje Hakkında

 Frontend tarafında modern React ekosistemi kullanılırken, Backend tarafında .NET 8 ve CQRS pattern ile yüksek performanslı bir yapı kurulmuştur.

### Öne Çıkan Mimari Özellikler
* **Onion Architecture:** Core, Infrastructure ve Presentation katmanlarının gevşek bağlılığı (Loose Coupling).
* **CQRS Pattern (MediatR):** Okuma (Query) ve Yazma (Command) işlemlerinin ayrıştırılması.
* **Dinamik Yetkilendirme (Dynamic Authorization):** Controller action'larına atanan özel attributeler (`[AuthorizeDefinition]`) sayesinde, çalışma zamanında (runtime) yetkilerin dinamik olarak yönetilmesi.
* **Repository Pattern ** Veri erişiminin soyutlanması.

## 🛠 Teknolojiler ve Araçlar

### Backend (.NET Core 8.0)
* **Core:** ASP.NET Core Web API, Entity Framework Core (Code First)
* **Mimari:** Clean Architecture, CQRS, Repository Pattern
* **Güvenlik:** IdentityServer4, JWT (Access/Refresh Tokens), Role-Based Authorization
* **Logging:** Serilog (Structured Logging)
* **Validation:** FluentValidation
* **Documentation:** Swagger / OpenAPI
* **Database:** MS SQL Server

### Frontend (React)
* **Core:** React 19.2, Vite 7.2
* **State Management:** Context API
* **Routing:** React Router DOM 7.12
* **HTTP Client:** Axios (Interceptors ile Token yönetimi)
* **UI Components:** Custom Components, Toast Notifications

## 📂 Proje Yapısı

Proje, Sorumlulukların Ayrılığı (SoC) ilkesine göre çok katmanlı olarak yapılandırılmıştır:

```text
Brands/
├── BrandsManagementSystem/          # Backend (ASP.NET Core)
│   ├── Core/                        # İş kuralları ve soyutlamalar
│   │   ├── Application/             # CQRS Handlers, DTOs, Validators, Interfaces
│   │   └── Domain/                  # Entities (POCOs)
│   ├── Infrastructure/              # Dış dünya entegrasyonları
│   │   ├── Persistence/             # EF Core, Migrations, Repositories
│   │   └── Infrastructure/          # Token Service, File Service, Mail Service
│   └── Presentation/                # API Endpoints
│       └── Controllers/             # RESTful Controllers
│
└── react-frontend/                  # Frontend (React + Vite)
    ├── src/
    │   ├── components/              # UI Bileşenleri (Auth, Products, Shared)
    │   ├── context/                 # Global State (Auth, Toast)
    │   └── services/                # API İstek Yönetimi


 🌟 Özellikler ve Durum (Status)
1. Ürün Yönetimi (Tamamlandı ✅)
Kullanıcılar ürünleri listeleyebilir, detaylarını görüntüleyebilir.

Admin yetkisine sahip kullanıcılar ürün ekleyebilir, güncelleyebilir ve silebilir.

Server-side ve Client-side validasyonlar aktiftir.

Pagination, Filtering ve Sorting özellikleri mevcuttur.

2. Kimlik Doğrulama (Tamamlandı ✅)
JWT tabanlı güvenli giriş (Login) ve kayıt (Register) işlemleri.

Refresh Token mekanizması ile oturum sürekliliği.

Korumalı Rotalar (Protected Routes) ile izinsiz giriş engelleme.

3. Gelişmiş Yetkilendirme Altyapısı (Backend: ✅ | Frontend: 🚧 Roadmap)
Backend tarafında aşağıdaki gelişmiş özellikler kodlanmış ve Swagger üzerinden test edilebilir durumdadır:

Dinamik Rol Yönetimi: API üzerinden yeni rol tanımlama (CreateRole), güncelleme ve silme.

Endpoint Bazlı Yetki Atama: AuthorizeDefinition attribute'u ile işaretlenen endpoint'lerin sisteme otomatik kaydedilmesi ve rollere atanması.

Kullanıcıya Rol Atama: Adminlerin, kullanıcılara dinamik olarak rol atayabilmesi (AssignRoleToUser).

Not: Bu özelliklerin yönetim paneli arayüzleri geliştirme aşamasındadır (Phase 2), ancak API endpointleri tam fonksiyoneldir.

👨‍💻 Geliştirici Notları (Key Contributions)
Dynamic Menu & Permission Discovery: ApplicationServicesController içerisinde reflection kullanılarak, projedeki tüm yetkilendirilebilir endpointler otomatik olarak taranır ve veritabanı ile senkronize edilir. Bu sayede kod tarafında yeni bir endpoint eklendiğinde yetki sistemine otomatik dahil olur.