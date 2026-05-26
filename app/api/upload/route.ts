import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Utility function to generate slugs
function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[ğğ]/g, "g")
    .replace(/[üß]/g, "u")
    .replace(/[şş]/g, "s")
    .replace(/[ıı]/g, "i")
    .replace(/[öö]/g, "o")
    .replace(/[çç]/g, "c")
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(request: Request) {
  try {
    // 1. Authenticate Admin Session
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, categoryId, pdfUrl, thumbnail, featured } = body;

    if (!title || !categoryId || !pdfUrl) {
      return NextResponse.json({ error: "Başlık, kategori ve dosya linki gereklidir." }, { status: 400 });
    }

    // Generate unique slug
    let baseSlug = generateSlug(title);
    let uniqueSlug = baseSlug;
    let counter = 1;

    while (await prisma.pdf.findUnique({ where: { slug: uniqueSlug } })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Verify that the selected categoryId still exists in the database
    const categoryExists = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!categoryExists) {
      return NextResponse.json(
        { error: "Seçilen kategori geçerli değil veya silinmiş. Lütfen sayfayı yenileyip tekrar deneyin." },
        { status: 400 }
      );
    }

    const newPdf = await prisma.pdf.create({
      data: {
        title,
        slug: uniqueSlug,
        description: description || "",
        categoryId,
        pdfUrl,
        thumbnail: thumbnail || null,
        featured: !!featured,
        published: true,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(newPdf, { status: 201 });
  } catch (error) {
    console.error("Error inside upload record API:", error);
    return NextResponse.json({ error: "PDF kaydı oluşturulurken hata oluştu." }, { status: 500 });
  }
}
