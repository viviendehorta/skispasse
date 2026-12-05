import 'vitest';
import type { CheckOptions } from 'archunit';

declare module 'vitest' {
  interface Matchers<T = any> {
    toPassAsync(options?: CheckOptions): Promise<void>;
  }
}
