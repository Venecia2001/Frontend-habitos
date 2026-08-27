import { z } from "zod";

export const cambiarPasswordSchema = z
  .object({
    passwordActual: z
      .string()
      .min(1, { message: "La contraseña actual es requerida" }),
    nuevaPassword: z.string().min(6, {
      message: "La nueva contraseña debe tener al menos 6 caracteres",
    }),
    confirmarPassword: z
      .string()
      .min(1, { message: "Confirma tu nueva contraseña" }),
  })
  .refine((data) => data.nuevaPassword === data.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"], // Asigna el error al campo de confirmación
  });
