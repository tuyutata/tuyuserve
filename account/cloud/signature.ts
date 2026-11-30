// 验证途遇账户的sr25519钱包签名。 / Verify sr25519 wallet signatures for Tuyu accounts.

import { signatureVerify } from '@polkadot/util-crypto/signature/verify';

// 途遇账户主认证只接受 sr25519，非法签名和公钥统一返回 false。 / Primary Tuyu account authentication accepts only sr25519; invalid signatures and public keys both return false.
export async function verifyWalletSignature(
  message: Uint8Array,
  signature: string,
  accountId: string,
): Promise<boolean> {
  try {
    const result = signatureVerify(message, signature, accountId);
    return result.isValid && result.crypto === 'sr25519';
  } catch {
    return false;
  }
}
