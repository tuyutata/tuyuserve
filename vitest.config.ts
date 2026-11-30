// 配置Node环境下途遇服务端业务测试的发现范围。 / Configure discovery of TuyuServe business tests in the Node environment.

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
});

