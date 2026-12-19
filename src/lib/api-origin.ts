import { DefaultApiOrigin } from '../constants/defaults';
import { ClientEnvKeys } from '../constants/env-keys';

export function readApiOrigin(): string {
  const raw = process.env[ClientEnvKeys.API_ORIGIN];
  if (raw === undefined || raw.length === 0) {
    return DefaultApiOrigin;
  }

  return raw.replace(/\/$/, '');
}
