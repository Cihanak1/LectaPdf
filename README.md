# LectaPdf

PDF belgelerini kategoriler halinde sunan ve aranabilir bir arşivde gezinmeyi sağlayan çevrimiçi kütüphane.

[Canlı demo](https://lecta-pdf.vercel.app/)

## Özellikler

- Kategoriye göre gezinme ve PDF arama.
- PDF kayıtları için ayrıntı sayfaları.
- Oturum gerektiren yönetim alanı ve UploadThing üzerinden PDF yükleme.

## Teknoloji

Next.js 15, React 19, TypeScript, Tailwind CSS, PostgreSQL, Prisma, NextAuth ve UploadThing.

## Yerel kurulum

Node.js 22, npm ve erişebildiğin bir PostgreSQL veritabanı kullan. Proje kökünde `.env` dosyası oluştur.

| Değişken | Yerel kullanım |
| --- | --- |
| `DATABASE_URL` | PostgreSQL bağlantı dizesi. |
| `NEXTAUTH_SECRET` | Yerelde üretilen güçlü ve rastgele oturum anahtarı. |
| `NEXTAUTH_URL` | Yerel adres için `http://localhost:3000`. |
| `UPLOADTHING_TOKEN` | PDF yükleme için UploadThing uygulama belirteci. |

```sh
npm ci
npx prisma db push
npm run dev
```

[localhost:3000](http://localhost:3000) adresini aç. `npm ci`, kurulum sırasında Prisma istemcisini üretir. `prisma db push` komutunu geliştirme veritabanında çalıştır. Yeni arşiv boş başlar.

Üretim derlemesini yerelde denemek için aynı ortam yapılandırmasıyla `npm run build` ve ardından `npm start` çalıştır.
