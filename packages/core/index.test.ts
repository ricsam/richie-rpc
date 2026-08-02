import { describe, expect, it } from 'bun:test';
import { interpolatePath, matchPath } from './index';

describe('path parameters', () => {
  it('round-trips regular parameters containing slashes and spaces', () => {
    const path = interpolatePath('/b/:projectId/:branchName', {
      projectId: 'project one',
      branchName: 'ft/esm-support',
    });

    expect(path).toBe('/b/project%20one/ft%2Fesm-support');
    expect(matchPath('/b/:projectId/:branchName', path)).toEqual({
      projectId: 'project one',
      branchName: 'ft/esm-support',
    });
  });

  it('returns no match for malformed percent encoding', () => {
    expect(matchPath('/b/:projectId/:branchName', '/b/project/ft%2')).toBeNull();
  });

  it('preserves wildcard path semantics', () => {
    const path = interpolatePath('/files/*path', { path: 'a/b/c.txt' });
    expect(path).toBe('/files/a/b/c.txt');
    expect(matchPath('/files/*path', path)).toEqual({ path: 'a/b/c.txt' });
  });
});
