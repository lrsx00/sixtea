"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { saveMediaAction } from "@/app/actions/media";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function getImageSize(file: File) {
  if (!file.type.startsWith("image/")) {
    return { width: null, height: null };
  }

  return new Promise<{ width: number | null; height: number | null }>((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      const { naturalWidth, naturalHeight } = img;
      URL.revokeObjectURL(objectUrl);
      resolve({ width: naturalWidth, height: naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ width: null, height: null });
    };
    img.src = objectUrl;
  });
}

export function MediaUploader() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSelect = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleChange = useCallback(async () => {
    const file = inputRef.current?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setProgress(5);

    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
      const params = new URLSearchParams({
        ext,
        type: file.type || "application/octet-stream",
      });

      const uploadInfoRes = await fetch(`/api/upload?${params.toString()}`);
      if (!uploadInfoRes.ok) {
        throw new Error("获取上传签名失败");
      }
      const { url, key } = (await uploadInfoRes.json()) as { url: string; key: string };
      setProgress(25);

      const putRes = await fetch(url, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type || "application/octet-stream",
        },
      });
      if (!putRes.ok) {
        throw new Error("上传到 COS 失败");
      }
      setProgress(70);

      const { width, height } = await getImageSize(file);
      setProgress(85);

      const saveResult = await saveMediaAction({
        filename: file.name,
        key,
        url,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        width,
        height,
      });

      if (saveResult?.error) {
        throw new Error(saveResult.error);
      }

      setProgress(100);
      toast.success("上传成功");
    } catch (error) {
      const message = error instanceof Error ? error.message : "上传失败";
      toast.error(message);
    } finally {
      setIsUploading(false);
      setProgress(0);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }, []);

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>上传文件到 COS</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          onClick={handleSelect}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const droppedFile = e.dataTransfer.files?.[0];
            if (droppedFile && inputRef.current) {
              inputRef.current.files = e.dataTransfer.files;
              void handleChange();
            }
          }}
          className="flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-3 rounded-md border border-dashed p-6 text-center transition hover:border-primary"
        >
          <p className="text-sm text-muted-foreground">
            点击选择文件或拖拽到此处，支持图片直传 COS
          </p>
          <Button type="button" variant="outline" disabled={isUploading}>
            {isUploading ? "上传中..." : "选择文件"}
          </Button>
          {isUploading && (
            <div className="w-full max-w-xs rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={() => void handleChange()}
        />
      </CardContent>
    </Card>
  );
}


