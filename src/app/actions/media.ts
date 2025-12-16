"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const mediaInputSchema = z.object({
  filename: z.string().min(1),
  key: z.string().min(1),
  url: z.string().url(),
  mimeType: z.string().min(1),
  size: z.number().nonnegative(),
  width: z.number().int().nonnegative().nullable().optional(),
  height: z.number().int().nonnegative().nullable().optional(),
  siteId: z.string().optional(),
});

export type SaveMediaInput = z.infer<typeof mediaInputSchema>;
export type SaveMediaResult = { success: true } | { error: string };

export async function saveMediaAction(input: SaveMediaInput): Promise<SaveMediaResult> {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const parsed = mediaInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: "Invalid payload" };
  }

  const data = parsed.data;

  let targetSiteId = data.siteId;
  if (!targetSiteId) {
    const defaultSite = await prisma.site.findFirst({ select: { id: true } });
    if (!defaultSite) {
      return { error: "No site available to attach media" };
    }
    targetSiteId = defaultSite.id;
  }

  try {
    await prisma.media.create({
      data: {
        filename: data.filename,
        key: data.key,
        url: data.url,
        mimeType: data.mimeType,
        size: data.size,
        width: data.width ?? null,
        height: data.height ?? null,
        siteId: targetSiteId,
      },
    });
  } catch (error) {
    console.error("saveMediaAction error", error);
    return { error: "Failed to save media" };
  }

  revalidatePath("/admin/media");
  return { success: true };
}


