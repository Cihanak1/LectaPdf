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

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { pdfs: { where: { published: true, deletedAt: null } } },
        },
      },
      orderBy: { name: "asc" },
    });
    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error retrieving categories:", error);
    return NextResponse.json({ error: "Kategoriler getirilirken hata oluştu." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    // Authenticate Admin
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const body = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: "Kategori adı gereklidir." }, { status: 400 });
    }

    const slug = generateSlug(name);

    // Verify uniqueness
    const existing = await prisma.category.findUnique({
      where: { slug },
    });

    if (existing) {
      return NextResponse.json({ error: "Bu kategori zaten mevcut." }, { status: 400 });
    }

    const newCategory = await prisma.category.create({
      data: {
        name,
        slug,
      },
    });

    return NextResponse.json(newCategory, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json({ error: "Kategori oluşturulurken hata oluştu." }, { status: 500 });
  }
}
