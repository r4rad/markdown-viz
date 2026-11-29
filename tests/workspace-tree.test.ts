import { describe, it, expect } from 'vitest';
import { createWorkspaceTree } from '../src/components/WorkspaceTree';

describe('workspace tree header', () => {
  it('shows a Personal workspace header and a disabled Team Coming soon placeholder', () => {
    const tree = createWorkspaceTree();
    document.body.appendChild(tree);

    const header = tree.querySelector('.workspace-tree-header');
    expect(header).not.toBeNull();
    expect(header!.textContent).toContain('Personal workspace');
    expect(header!.textContent).toContain('Personal');

    const switcher = header!.querySelector<HTMLSelectElement>('.workspace-switcher');
    expect(switcher).not.toBeNull();
    expect(switcher!.textContent).toContain('Team');
    expect(switcher!.textContent).toContain('Coming soon');

    const disabledOption = Array.from(switcher!.options).find(option => option.disabled);
    expect(disabledOption).not.toBeUndefined();
    expect(disabledOption!.textContent).toContain('Coming soon');

    tree.remove();
  });
});
