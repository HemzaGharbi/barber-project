import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const BarberRegisterSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export const BarberLoginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export class BarberRegisterDto extends createZodDto(BarberRegisterSchema) {}
export class BarberLoginDto extends createZodDto(BarberLoginSchema) {}
