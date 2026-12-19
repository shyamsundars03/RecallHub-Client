import { NextResponse } from 'next/server';
import { HealthMessages } from '@/constants/messages/health.messages';
import type { IClientHealthStatus } from '@/types/health-status';

export function GET(): NextResponse {
  const data: IClientHealthStatus = {
    status: 'ok',
    service: 'recallhub-frontend',
  };

  return NextResponse.json({
    success: true,
    message: HealthMessages.OK,
    data,
    error: null,
  });
}
