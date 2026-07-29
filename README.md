# AI Destekli Görev ve Doküman Yönetim Sistemi (Frontend)

Bu proje, bir şirket içinde kullanılabilecek profesyonel bir görev ve proje yönetim panelinin **frontend** kısmıdır. React ile geliştirilmiştir ve backend (ASP.NET Core Web API) ile entegre çalışacak şekilde tasarlanmıştır.

## Kullanılan Teknolojiler

- React 19
- React Router DOM 7
- Bootstrap 5
- Axios
- Chart.js

## Özellikler

- JWT tabanlı kullanıcı girişi ve kayıt sistemi
- Korumalı sayfalar (Protected Routes)
- Proje ve görev yönetimi (CRUD işlemleri)
- Dashboard üzerinde istatistik kartları ve grafikler
- Responsive tasarım

## Kurulum

\`\`\`bash
npm install
npm run dev
\`\`\`

## Proje Yapısı

\`\`\`
src/
  components/   → Tekrar kullanılabilir bileşenler (Navbar, Sidebar, ProtectedRoute)
  context/      → Global state yönetimi (AuthContext)
  data/         → Geçici/mock veri dosyaları
  layouts/      → Sayfa düzeni bileşenleri (MainLayout)
  pages/        → Uygulama sayfaları (Login, Dashboard, Projects, Tasks, vs.)
  services/     → API bağlantı yapılandırması (Axios)
\`\`\`

## Geliştirme Durumu

Bu proje ekip çalışmasıyla geliştirilmektedir. Backend kısmı ayrı bir ekip arkadaşı tarafından ASP.NET Core ile geliştirilmektedir.