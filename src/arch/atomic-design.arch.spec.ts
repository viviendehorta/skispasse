import { describe, expect, it } from 'vitest';
import { globSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { atomicDesignLevels } from '../app/atomic-design-levels';

const APP = 'src/app';

const { atoms, molecules, organisms } = atomicDesignLevels;
const classified = [...atoms, ...molecules, ...organisms];

function componentFolders(pattern: string): string[] {
  return globSync(`${APP}/${pattern}/*.component.ts`).map(path => relative(APP, dirname(path)));
}

const allComponents = componentFolders('{design-system,component}/**');

function usedComponents(folder: string): string[] {
  return globSync(`${APP}/${folder}/*.ts`)
    .flatMap(path => [...readFileSync(path, 'utf-8').matchAll(/from\s+['"](\.[^'"]+)['"]/g)]
      .map(match => relative(APP, dirname(resolve(dirname(path), match[1])))))
    .filter(usedFolder => usedFolder !== folder && allComponents.includes(usedFolder));
}

function forbiddenUses(folders: string[], allowedFolders: string[]): string[] {
  return folders.flatMap(folder => usedComponents(folder)
    .filter(usedFolder => !allowedFolders.includes(usedFolder))
    .map(usedFolder => `${folder} -> ${usedFolder}`));
}

describe('atomic design', () => {
  it('classifies every design system component', () => {
    expect(componentFolders('design-system/*').filter(folder => !classified.includes(folder))).toEqual([]);
  });

  it('classifies only existing components, once', () => {
    expect(classified.filter(folder => !allComponents.includes(folder))).toEqual([]);
    expect(classified.filter((folder, index) => classified.indexOf(folder) !== index)).toEqual([]);
  });

  it('atoms do not use other components', () => {
    expect(forbiddenUses(atoms, [])).toEqual([]);
  });

  it('molecules only use atoms', () => {
    expect(forbiddenUses(molecules, atoms)).toEqual([]);
  });

  it('organisms only use atoms and molecules', () => {
    expect(forbiddenUses(organisms, [...atoms, ...molecules])).toEqual([]);
  });
});
