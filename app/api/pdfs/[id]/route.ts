import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const incrementView = searchParams.get("view") === "true";

    let pdf;

    if (incrementView) {
      // Atomic increment views on read
      pdf = await prisma.pdf.update({
        where: { id },
        data: { views: { increment: 1 } },
        include: { category: true },
      });
    } else {
      pdf = await prisma.pdf.findUnique({
        where: { id },
        include: { category: true },
      });
    }

    if (!pdf || pdf.deletedAt) {
      return NextResponse.json({ error: "Aradığınız PDF bulunamadı." }, { status: 404 });
    }

    return NextResponse.json(pdf);
  } catch (error) {
    console.error("Error fetching single PDF:", error);
    return NextResponse.json({ error: "PDF bilgisi getirilirken hata oluştu." }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate Admin
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, description, categoryId, pdfUrl, featured, published } = body;

    // Verify PDF exists
    const existing = await prisma.pdf.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Düzenlenmek istenen PDF bulunamadı." }, { status: 404 });
    }

    const updatedPdf = await prisma.pdf.update({
      where: { id },
      data: {
        title: title !== undefined ? title : existing.title,
        description: description !== undefined ? description : existing.description,
        categoryId: categoryId !== undefined ? categoryId : existing.categoryId,
        pdfUrl: pdfUrl !== undefined ? pdfUrl : existing.pdfUrl,
        featured: featured !== undefined ? featured : existing.featured,
        published: published !== undefined ? published : existing.published,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(updatedPdf);
  } catch (error) {
    console.error("Error updating PDF:", error);
    return NextResponse.json({ error: "PDF bilgileri güncellenirken hata oluştu." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate Admin
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Bu işlemi gerçekleştirmek için admin yetkiniz bulunmalıdır." }, { status: 401 });
    }

    const { id } = await params;

    // Verify PDF exists
    const existing = await prisma.pdf.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Silinmek istenen PDF bulunamadı." }, { status: 404 });
    }

    // Perform standard deletion to clear database record
    await prisma.pdf.delete({
      where: { id },
    });

    return NextResponse.json({ message: "PDF başarıyla silindi." });
  } catch (error) {
    console.error("Error deleting PDF:", error);
    return NextResponse.json({ error: "PDF silinirken hata oluştu." }, { status: 500 });
  }
}
