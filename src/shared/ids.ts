// 生成随机业务标识并校验途遇号、账户、实例、设备和产品标识。 / Generate random business identifiers and validate Tuyu IDs and account, instance, device, and product identifiers.

import type { ProductId } from '../types';

export function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().replaceAll('-', '')}`;
}

export function assertTuyuId(value: unknown): string {
  if (
    typeof value !== 'string'
    || value.length < 1
    || value.length > 64
    || !/^[A-Za-z0-9._-]+$/.test(value)
  ) {
    throw new TypeError('invalid_tuyu_id');
  }
  return value;
}

export function assertAccountId(value: unknown): string {
  if (typeof value !== 'string' || !/^0x[0-9a-fA-F]{64}$/.test(value)) {
    throw new TypeError('invalid_account_id');
  }
  return value.toLowerCase();
}

export function assertInstanceId(value: unknown): string {
  if (typeof value !== 'string' || !/^tmi_[0-9a-f]{32}$/.test(value)) {
    throw new TypeError('invalid_instance_id');
  }
  return value;
}

export function assertDeviceId(value: unknown): string {
  if (
    typeof value !== 'string'
    || value.length < 1
    || value.length > 128
    || !/^[A-Za-z0-9._:-]+$/.test(value)
  ) {
    throw new TypeError('invalid_device_id');
  }
  return value;
}

export function assertProductId(value: unknown): ProductId {
  if (
    value !== 'tuyulove'
    && value !== 'tuyulife'
    && value !== 'tuyuserve'
    && value !== 'tuyubooking'
    && value !== 'tuyufactory'
  ) {
    throw new TypeError('invalid_product_id');
  }
  return value;
}
