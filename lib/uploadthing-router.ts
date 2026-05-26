import { createUploadthing, type FileRouter } from "uploadthing/next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({
    pdf: {
      maxFileSize: "32MB",
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      // Protect the upload endpoint using our Auth.js config
      const session = await getServerSession(authOptions);
      if (!session) throw new Error("Bu işlemi gerçekleştirmek için giriş yapmalısınız.");
      return { userId: (session.user as any).id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("PDF Upload successfully completed! User:", metadata.userId);
      console.log("Uploaded file URL:", file.url);
      return { fileUrl: file.url, fileName: file.name, fileSize: file.size };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
