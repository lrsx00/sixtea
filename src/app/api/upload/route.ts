import COS from "cos-nodejs-sdk-v5";
import { NextResponse } from "next/server";

const { COS_SECRET_ID, COS_SECRET_KEY, COS_BUCKET, COS_REGION } = process.env;

export async function GET(request: Request) {
  if (!COS_SECRET_ID || !COS_SECRET_KEY || !COS_BUCKET || !COS_REGION) {
    return NextResponse.json(
      { error: "COS config missing: COS_SECRET_ID/COS_SECRET_KEY/COS_BUCKET/COS_REGION" },
      { status: 500 },
    );
  }

  const { searchParams } = new URL(request.url);
  const ext = (searchParams.get("ext") || "bin").replace(/[^a-zA-Z0-9]/g, "") || "bin";
  const mimeType = searchParams.get("type") || "application/octet-stream";

  const key = `uploads/${Date.now()}-${Math.random().toString(16).slice(2)}.${ext}`;

  try {
    const cos = new COS({
      SecretId: COS_SECRET_ID,
      SecretKey: COS_SECRET_KEY,
    });

    const url = cos.getObjectUrl({
      Bucket: COS_BUCKET,
      Region: COS_REGION,
      Key: key,
      Method: "PUT",
      Sign: true,
      Expires: 60,
      Headers: {
        "Content-Type": mimeType,
      },
    });

    return NextResponse.json({ url, key });
  } catch (error) {
    console.error("COS presign error", error);
    return NextResponse.json({ error: "Failed to generate presigned URL" }, { status: 500 });
  }
}


