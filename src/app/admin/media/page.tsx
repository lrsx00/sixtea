/* eslint-disable @next/next/no-img-element */
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MediaUploader } from "@/components/admin/media-uploader";

type MediaItem = Awaited<ReturnType<typeof prisma.media.findMany>>[number];

export default async function AdminMediaPage() {
  const medias: MediaItem[] = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">媒体库</h1>
      </div>

      <MediaUploader />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {medias.map((media: MediaItem) => (
          <Card key={media.id} className="overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={media.url}
                alt={media.filename}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <CardHeader>
              <CardTitle className="truncate text-sm">{media.filename}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-1">
              <div>类型: {media.mimeType}</div>
              <div>大小: {(media.size / 1024).toFixed(1)} KB</div>
              <div>
                尺寸:{" "}
                {media.width && media.height ? `${media.width}x${media.height}` : "未知"}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


