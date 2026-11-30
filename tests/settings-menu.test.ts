import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { initSettingsMenu, openSettingsMenu, closeSettingsMenu } from '../src/components/SettingsMenu';
import { emit } from '../src/lib/events';
import { isFirebaseReady, getCloudFiles } from '../src/lib/auth';

vi.mock('../src/lib/auth', () => ({
  signInWithGitHub: vi.fn(),
  signInWithGoogle: vi.fn(),
  signOut: vi.fn(),
  isFirebaseReady: vi.fn(() => false),
  syncToCloud: vi.fn(),
  loadFromCloud: vi.fn(),
  deleteCloudFile: vi.fn(),
  getCloudFiles: vi.fn(async () => []),
}));

function sectionLabels(): Array<string | null> {
  return Array.from(document.querySelectorAll('.settings-section-label'))
    .map(label => label.textContent);
}

describe('settings menu sections', () => {
  beforeEach(() => {
    closeSettingsMenu();
    document.body.innerHTML = '';
    vi.mocked(isFirebaseReady).mockReset();
    vi.mocked(isFirebaseReady).mockReturnValue(false);
    vi.mocked(getCloudFiles).mockClear();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn(), removeItem: vi.fn(), clear: vi.fn() });
    vi.stubGlobal('sessionStorage', { getItem: () => null, setItem: vi.fn(), removeItem: vi.fn(), clear: vi.fn() });
  });

  afterEach(() => {
    closeSettingsMenu();
    vi.unstubAllGlobals();
  });

  it('does not append empty Account or Workspace sections when unconfigured', () => {
    openSettingsMenu();

    expect(sectionLabels()).not.toContain('Account');
    expect(sectionLabels()).not.toContain('Workspace');
  });

  it('separates Account from Workspace sections when signed in', () => {
    initSettingsMenu();
    emit('auth-changed', {
      uid: 'u1',
      displayName: 'Alice',
      email: 'a@example.com',
      photoURL: null,
      provider: 'github',
    });
    vi.mocked(isFirebaseReady).mockReturnValue(true);

    openSettingsMenu();

    const labels = sectionLabels();
    expect(labels).toContain('Account');
    expect(labels).toContain('Workspace');
    expect(labels.indexOf('Account')).toBeLessThan(labels.indexOf('Workspace'));
  });
});
