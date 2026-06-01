import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const RedeemDirectSchema = z.object({
  qrCode: z.string(),
  pointsRequired: z.number().min(1),
  bonusTitle: z.string(),
});

export class RedeemDirectDto extends createZodDto(RedeemDirectSchema) {}
