"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// READ + SEARCH (menggunakan contains pada findMany sesuai spesifikasi)
export async function getAssignments(keyword: string = "") {
  const cleanKeyword = keyword.trim();

  return await prisma.assignment.findMany({
    where: cleanKeyword
      ? {
          OR: [
            { title: { contains: cleanKeyword, mode: "insensitive" } },
            { course: { contains: cleanKeyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [{ isCompleted: "asc" }, { createdAt: "desc" }],
  });
}

// CREATE
export async function createAssignment(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const priority = String(formData.get("priority") || "Sedang").trim();

  if (!title || !course) return;

  await prisma.assignment.create({
    data: { title, course, priority, isCompleted: false },
  });

  revalidatePath("/");
}

// UPDATE (Ubah detail tugas)
export async function updateAssignment(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const priority = String(formData.get("priority") || "Sedang").trim();

  if (!id || !title || !course) return;

  await prisma.assignment.update({
    where: { id },
    data: { title, course, priority },
  });

  revalidatePath("/");
}

// UPDATE STATUS (Toggle Boolean isCompleted)
export async function toggleAssignmentStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const currentStatus = formData.get("isCompleted") === "true";

  if (!id) return;

  await prisma.assignment.update({
    where: { id },
    data: { isCompleted: !currentStatus },
  });

  revalidatePath("/");
}

// DELETE
export async function deleteAssignment(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.assignment.delete({
    where: { id },
  });

  revalidatePath("/");
}
