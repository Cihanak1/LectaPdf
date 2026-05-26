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

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate Admin Session
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: "Kategori adı gereklidir." }, { status: 400 });
    }

    // Verify category exists
    const existing = await prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Düzenlenmek istenen kategori bulunamadı." }, { status: 404 });
    }

    const newSlug = generateSlug(name);

    // Verify uniqueness of new slug
    const duplicate = await prisma.category.findFirst({
      where: {
        slug: newSlug,
        id: { not: id },
      },
    });

    if (duplicate) {
      return NextResponse.json({ error: "Bu kategori adı veya benzer bir slug zaten kullanılıyor." }, { status: 400 });
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        name,
        slug: newSlug,
      },
    });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json({ error: "Kategori güncellenirken hata oluştu." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate Admin Session
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const { id } = await params;

    // Verify category exists
    const existing = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { pdfs: { where: { published: true, deletedAt: null } } },
        },
      },
    });

    if (!existing) {
      return NextResponse.json({ error: "Silinmek istenen kategori bulunamadı." }, { status: 404 });
    }

    // Secure relation check to prevent data corruption
    if (existing._count.pdfs > 0) {
      return NextResponse.json(
        { error: `Bu kategoriye bağlı ${existing._count.pdfs} döküman bulunmaktadır. Kategori silinmeden önce bu dökümanları başka kategoriye taşımalı veya silmelisiniz.` },
        { status: 400 }
      );
    }

    // Perform deletion
    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Kategori başarıyla silindi." });
  } catch (error) {
    console.error("Error deleting category:", error);
    return NextResponse.json({ error: "Kategori silinirken hata oluştu." }, { status: 500 });
  }
}
