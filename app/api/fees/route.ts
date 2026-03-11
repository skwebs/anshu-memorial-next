// app/api/fees/route.ts
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiResponse, apiError } from "@/lib/utils";
import { requireAuth } from "@/lib/auth";
import { z } from "zod";

// GET /api/fees?studentId=xxx  (ADMIN/TEACHER or own fees)
export async function GET(req: NextRequest) {
  const { error, payload } = requireAuth(req);
  if (error || !payload) return apiError(error || "Unauthorized", 401);

  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get("studentId") || undefined;
  const status    = searchParams.get("status")    || undefined;

  // Parents/Students can only see their own student's fees
  const where: any = {};
  if (studentId) {
    where.studentId = studentId;
  } else if (payload.role === "PARENT" || payload.role === "STUDENT") {
    // Find user's linked student
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { studentId: true },
    });
    if (!user?.studentId) return apiError("No student linked to this account", 404);
    where.studentId = user.studentId;
  } else if (payload.role !== "ADMIN" && payload.role !== "TEACHER") {
    return apiError("Forbidden", 403);
  }

  if (status) where.status = status.toUpperCase();

  const fees = await prisma.fee.findMany({
    where,
    include: { student: { select: { name: true, admissionNo: true } } },
    orderBy: { dueDate: "desc" },
  });

  return apiResponse(fees);
}

const FeeSchema = z.object({
  studentId:   z.string(),
  amount:      z.number().positive(),
  month:       z.string().min(3),
  dueDate:     z.string(),
  status:      z.enum(["PENDING", "PAID", "OVERDUE", "WAIVED"]).optional(),
  paidDate:    z.string().optional(),
  receiptNo:   z.string().optional(),
  paymentMode: z.string().optional(),
});

// POST /api/fees — Create fee record (ADMIN)
export async function POST(req: NextRequest) {
  const { error } = requireAuth(req, ["ADMIN"]);
  if (error) return apiError(error, 401);

  try {
    const body   = await req.json();
    const parsed = FeeSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.errors.map(e => e.message).join(", "));

    const { dueDate, paidDate, ...rest } = parsed.data;
    const fee = await prisma.fee.create({
      data: {
        ...rest,
        dueDate:  new Date(dueDate),
        paidDate: paidDate ? new Date(paidDate) : null,
      },
    });
    return apiResponse(fee, "Fee record created", 201);
  } catch (err) {
    console.error(err);
    return apiError("Internal server error", 500);
  }
}

// PATCH /api/fees — Mark fee as paid (ADMIN)
export async function PATCH(req: NextRequest) {
  const { error } = requireAuth(req, ["ADMIN"]);
  if (error) return apiError(error, 401);

  try {
    const { id, status, paidDate, receiptNo, paymentMode } = await req.json();
    if (!id) return apiError("Fee ID required");

    const fee = await prisma.fee.update({
      where: { id },
      data:  {
        status,
        paidDate:    paidDate    ? new Date(paidDate) : undefined,
        receiptNo:   receiptNo   || undefined,
        paymentMode: paymentMode || undefined,
      },
    });
    return apiResponse(fee, "Fee updated");
  } catch (err) {
    console.error(err);
    return apiError("Internal server error", 500);
  }
}
