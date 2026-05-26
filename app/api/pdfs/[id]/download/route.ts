import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Increment downloads atomically
    const pdf = await prisma.pdf.update({
      where: { id },
      data: { downloads: { increment: 1 } },
    });

    if (!pdf || pdf.deletedAt) {
      return NextResponse.json({ error: "İndirilmek istenen PDF bulunamadı." }, { status: 404 });
    }

    // Redirect to the actual PDF URL
    return NextResponse.redirect(pdf.pdfUrl);
  } catch (error) {
    console.error("Error tracking PDF download:", error);
    return NextResponse.json({ error: "İndirme işlemi sırasında hata oluştu." }, { status: 500 });
  }
}
