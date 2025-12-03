Genel Bakış

Bu, iki aşamalı (bekletme-onaylama) rezervasyon durumu için kısmen tamamlanmış bir arka uçtur (backend).

Node.js, Express ve MongoDB (Mongoose) ile uygulanmıştır.

Bu teslim edilebilir ürün, proje iskeletini, JWT kimlik doğrulamasını, Etkinlik oluşturmayı, Etkinlik detayını ve temel bir BEKLETME (HOLD) rezervasyon uç noktasını uygulamaktadır.

İstenen %40-50 tamamlanma oranını yansıtacak şekilde bilerek bırakılmış/işaretlenmiş YAPILACAKLAR (TODO) mevcuttur.

Dosyalar

src/app.js - uygulama giriş noktası

src/models/Event.js

src/models/Reservation.js

src/routes/auth.js

src/routes/events.js

src/routes/reservations.js

README.md (bu dosya)

.env

Yerel Olarak Çalıştırmak İçin

.env.example dosyasını .env olarak kopyalayın ve MONGO_URI ile JWT_SECRET değerlerini ayarlayın.

npm install

npm run start

Token almak için POST /auth/login kullanın (admin/admin123).

Uygulanan Uç Noktalar

POST /auth/login - sabit kodlanmış yönetici için JWT döndürür (kullanıcı adı: admin, şifre: admin123)

POST /events - etkinlik oluşturma (yönetici)

GET /events/:id - etkinlik detaylarını alma

POST /reservations/hold - bir BEKLETME oluşturma (temel uygulama)

YAPILACAKLAR (Kasten Bırakılan)

Atomik eşzamanlılık yönetimi (SELECT FOR UPDATE / findOneAndUpdate with $expr + $inc) — önerilen iyileştirme.

Çok belgeli güncellemeler için İşlemler (Transactions)

ONAYLAMA (CONFIRM) uç noktası (BEKLETME -> ONAYLANDI)

Süresi dolmuş bekletmeleri kaldırmak için Cron işi / arka plan çalışanı

Postman koleksiyonu

Testler