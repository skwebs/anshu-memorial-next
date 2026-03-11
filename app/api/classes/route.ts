// app/api/classes/route.ts
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiResponse, apiError } from "@/lib/utils";

// GET /api/classes — Public: list all classes with their subjects
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const withSubjects = searchParams.get("subjects") === "true";

  const classes = await prisma.class.findMany({
    orderBy: { name: "asc" },
    include: withSubjects ? { subjects: { select: { id: true, name: true, code: true } } } : undefined,
  });

  return apiResponse(classes);
}
