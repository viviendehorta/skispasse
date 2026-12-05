import { describe, expect, it } from 'vitest';
import { globSync, readFileSync } from 'node:fs';
import { FileInfo, projectFiles } from 'archunit';

const TS_CONFIG = './tsconfig.app.json';
const DESIGN_SYSTEM = 'src/app/design-system/**';

function filesOutsideDesignSystemMatching(pattern: string, forbidden: RegExp): string[] {
  return globSync(pattern, { exclude: [DESIGN_SYSTEM] })
    .filter(path => forbidden.test(readFileSync(path, 'utf-8')));
}

describe('design system', () => {
  it('is the only place importing PrimeNg', async () => {
    const rule = projectFiles(TS_CONFIG)
      .inPath('src/app/**/*.ts', { except: { inPath: DESIGN_SYSTEM } })
      .shouldNot()
      .adhereTo(
        (file: FileInfo) => /from\s+['"](primeng|@primeuix)/.test(file.content),
        'Only src/app/design-system may import PrimeNg',
      );
    await expect(rule).toPassAsync();
  });

  it('is the only place using PrimeNg in templates', () => {
    expect(filesOutsideDesignSystemMatching('src/app/**/*.html', /<p-|\bpButton\b|\bpInputText\b/)).toEqual([]);
  });

  it('is the only place using PrimeNg CSS variables', () => {
    expect(filesOutsideDesignSystemMatching('src/app/**/*.scss', /--p-/)).toEqual([]);
  });

  it('does not depend on feature components', async () => {
    const rule = projectFiles(TS_CONFIG)
      .inPath(DESIGN_SYSTEM)
      .shouldNot()
      .dependOnFiles()
      .inPath('src/app/component/**');
    await expect(rule).toPassAsync({ allowEmptyTests: true });
  });
});
