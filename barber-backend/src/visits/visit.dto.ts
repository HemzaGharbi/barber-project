import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const CreateVisitSchema = z.object({
  qrCode: z.string(),
  serviceId: z.string(),
});

export class CreateVisitDto extends createZodDto(CreateVisitSchema) {}

export const CreateServiceSchema = z.object({
  name: z.string(),
  points: z.number(),
});

export class CreateServiceDto extends createZodDto(CreateServiceSchema) {}
