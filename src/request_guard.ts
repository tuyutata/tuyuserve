// 校验安全请求、公开地址和会话，并实时检查商家授权。 / Validate secure requests, public addresses, and sessions, and check merchant authorization against current state.

import { ApiError } from './shared/api';
import { readSession } from '../account/cloud/session';
import { readMerchantRole } from './merchant/repository';
import type { Env, MerchantRole, SessionState, ProductId } from './types';

export function assertSecureRequest(request: Request): void {
  const url = new URL(request.url);
  const forwardedProtocol = request.headers.get('x-forwarded-proto');
  if (url.protocol !== 'https:' || (forwardedProtocol && forwardedProtocol !== 'https')) {
    throw new ApiError(400, 'https_required', '只允许安全连接');
  }
}

export function assertSecurePublicUrl(value: string, websocket = false): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ApiError(400, 'invalid_secure_url', '安全地址格式不合法');
  }
  if (url.protocol !== (websocket ? 'wss:' : 'https:')) {
    throw new ApiError(400, 'secure_transport_required', '地址必须使用安全协议');
  }
  return url;
}

export async function requireSession(
  request: Request,
  env: Env,
  productId: ProductId,
): Promise<SessionState> {
  const authorization = request.headers.get('authorization');
  if (!authorization?.startsWith('Bearer ')) {
    throw new ApiError(401, 'missing_session', '登录会话缺失');
  }
  const session = await readSession(env, authorization.slice('Bearer '.length), productId);
  if (!session) throw new ApiError(401, 'invalid_session', '登录会话无效');
  return session;
}

export async function requireMerchantSession(
  request: Request,
  env: Env,
  instanceId: string,
  roles: MerchantRole[] = ['MERCHANT_OWNER', 'MERCHANT_ADMIN'],
): Promise<SessionState> {
  const session = await requireSession(request, env, 'tuyubooking');
  // 中文注释：商家授权属于商家模块，每次请求实时读取，绝不写入账户会话。 / Merchant authorization belongs to the merchant module and is read afresh for every request; never copy it into an account session.
  const role = await readMerchantRole(env, instanceId, session.tuyu_id);
  if (role === null || !roles.includes(role)) {
    throw new ApiError(403, 'merchant_access_denied', '商家端管理员权限不足');
  }
  return session;
}
