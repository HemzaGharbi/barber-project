import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const LoginSchema = z.object({
  qrCode: z.string(),
});

export class LoginDto extends createZodDto(LoginSchema) {}

export interface ProfileResponseDto {
  qrCode: string;
  name?: string | null;
}
