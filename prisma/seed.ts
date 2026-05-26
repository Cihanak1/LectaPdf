import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding started...");

  // 1. Create Default Admin User
  const adminEmail = "admin@lectapdf.com";
  const existingUser = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        role: "ADMIN",
      },
    });
    console.log("Admin user created: admin@lectapdf.com / admin123");
  } else {
    console.log("Admin user already exists");
  }

  // 2. Create Categories
  const categoriesData = [
    { name: "Ders Notları", slug: "ders-notlari" },
    { name: "Kişisel Gelişim", slug: "kisisel-gelisim" },
    { name: "Yazılım", slug: "yazilim" },
    { name: "Tasarım", slug: "tasarim" },
  ];

  const categories = [];
  for (const cat of categoriesData) {
    const createdCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
      },
    });
    categories.push(createdCat);
    console.log(`Category verified/created: ${cat.name}`);
  }

  // 3. Create Sample PDFs
  const dersNotlariCat = categories.find((c) => c.slug === "ders-notlari");
  const yazilimCat = categories.find((c) => c.slug === "yazilim");
  const tasarimCat = categories.find((c) => c.slug === "tasarim");

  const samplePdfs = [
    {
      title: "10. Sınıf Fizik Notları",
      slug: "10-sinif-fizik-notlari",
      description: "Lise 10. sınıf fizik dersi için özenle hazırlanmış konu özetleri, formüller ve örnek problem çözümlerini barındırır.",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      categoryId: dersNotlariCat?.id || "",
      views: 142,
      downloads: 48,
      featured: true,
    },
    {
      title: "TYT Matematik Kampı",
      slug: "tyt-matematik-kampi",
      description: "TYT Matematik sınavına hazırlanan öğrenciler için hazırlanan, tüm temel matematik formülleri ve soru kalıplarının yer aldığı döküman.",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      categoryId: dersNotlariCat?.id || "",
      views: 325,
      downloads: 119,
      featured: true,
    },
    {
      title: "Biyoloji Konu Özeti",
      slug: "biyoloji-konu-ozeti",
      description: "Hücre bölünmesi, kalıtım ve sistemler konularını içeren animatik görsel destekli biyoloji dersi hazırlık dökümanı.",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      categoryId: dersNotlariCat?.id || "",
      views: 94,
      downloads: 32,
      featured: false,
    },
    {
      title: "Next.js 15 El Kitabı",
      slug: "nextjs-15-el-kitabi",
      description: "Modern Next.js 15 App Router yapısı, Server Components, API routes ve full-stack mimariyi öğreten kapsamlı Türkçe yazılım dökümanı.",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      categoryId: yazilimCat?.id || "",
      views: 512,
      downloads: 245,
      featured: true,
    },
    {
      title: "UI/UX Tasarım Temelleri",
      slug: "ui-ux-tasarim-temelleri",
      description: "Kreatif dijital tasarımlar için renk teorisi, tipografi, whitespace kuralları ve modern arayüz tasarımı ilkeleri.",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      categoryId: tasarimCat?.id || "",
      views: 210,
      downloads: 87,
      featured: false,
    },
  ];

  for (const pdf of samplePdfs) {
    if (pdf.categoryId) {
      await prisma.pdf.upsert({
        where: { slug: pdf.slug },
        update: {},
        create: {
          title: pdf.title,
          slug: pdf.slug,
          description: pdf.description,
          pdfUrl: pdf.pdfUrl,
          categoryId: pdf.categoryId,
          views: pdf.views,
          downloads: pdf.downloads,
          featured: pdf.featured,
        },
      });
      console.log(`PDF verified/created: ${pdf.title}`);
    }
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding: ", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
