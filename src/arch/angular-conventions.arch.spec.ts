import { describe, expect, it } from 'vitest';
import { FileInfo, projectFiles } from 'archunit';

const TS_CONFIG = './tsconfig.app.json';

describe('angular conventions', () => {
  it('components declare template and styles in separate files', async () => {
    const rule = projectFiles(TS_CONFIG)
      .withName('*.component.ts')
      .shouldNot()
      .adhereTo(
        (file: FileInfo) => /\b(template|styles)\s*:|host\s*:\s*\{[^}]*style/.test(file.content),
        'Components must use templateUrl and styleUrl, never inline template, styles or host style',
      );
    await expect(rule).toPassAsync();
  });

  it('has no circular dependencies', async () => {
    const rule = projectFiles(TS_CONFIG).inPath('src/app/**').should().haveNoCycles();
    await expect(rule).toPassAsync();
  });
});
