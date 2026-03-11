// app/api/admissions/[id]/route.ts
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiResponse, apiError } from "@/lib/utils";
import { requireAuth } from "@/lib/auth";

// GET /api/admissions/:id
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = requireAuth(req, ["ADMIN"]);
  if (error) return apiError(error, 401);

  const { id } = await params;
  const admission = await prisma.admission.findUnique({ where: { id } });
  if (!admission) return apiError("Admission not found", 404);
  return apiResponse(admission);
}

// PATCH /api/admissions/:id — update status/remarks
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = requireAuth(req, ["ADMIN"]);
  if (error) return apiError(error, 401);

  const { id } = await params;
  try {
    const body = await req.json();
    const updated = await prisma.admission.update({
      where: { id },
      data:  {
        status:  body.status  || undefined,
        remarks: body.remarks || undefined,
      },
    });
    return apiResponse(updated, "Admission updated");
  } catch (err) {
    return apiError("Admission not found or update failed", 404);
  }
}

// DELETE /api/admissions/:id
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = requireAuth(req, ["ADMIN"]);
  if (error) return apiError(error, 401);

  const { id } = await params;
  try {
    await prisma.admission.delete({ where: { id } });
    return apiResponse(null, "Admission deleted");
  } catch {
    return apiError("Admission not found", 404);
  }
}
