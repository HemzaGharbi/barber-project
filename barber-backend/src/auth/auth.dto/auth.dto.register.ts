import { createZodDto } from 'nestjs-zod';

import z from 'zod';

export const RegisterSchema = z.object({
  name: z.string().optional(),

  qrCode: z.string(),
});

export class RegisterDto extends createZodDto(RegisterSchema) {}

export interface ProfileResponseDto {
  id: string;
  name?: string | null;
  qrCode: string;
  points: number;
}
