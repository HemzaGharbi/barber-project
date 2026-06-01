import { Client } from '@prisma/client';
import { ProfileResponseDto } from './auth.dto.register';

export const toProfileResponseDto = (client: Client): ProfileResponseDto => {
  return {
    id: client.id,
    name: client.name,
    qrCode: client.qrCode,
    points: client.points,
  };
};
