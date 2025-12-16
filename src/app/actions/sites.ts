"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const createSiteSchema = z.object({
  name: z.string().min(1, "站点名称必填"),
  slug: z
    .string()
    .min(1, "Slug 必填")
    .regex(/^[a-z0-9-]+$/, "Slug 仅支持小写字母、数字和中划线"),
  domain: z
    .string()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
});

export async function createSiteAction(formData: FormData) {
  const raw = {
    name: formData.get("name"),
    slug: formData.get("slug"),
    domain: formData.get("domain"),
  };

  const parsed = createSiteSchema.safeParse(raw);

  if (!parsed.success) {
    // 简化处理：当前只返回首个错误信息，可按需扩展为 useFormState
    console.error("Create site validation error:", parsed.error.flatten());
    return;
  }

  const { name, slug, domain } = parsed.data;

  try {
    await prisma.site.create({
      data: {
        name,
        slug,
        domain,
      },
    });
  } catch (error) {
    console.error("Create site error:", error);
    return;
  }

  revalidatePath("/admin/sites");
  redirect("/admin/sites");
}


