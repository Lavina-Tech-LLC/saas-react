import { render } from '@/test';

import { LoadingBar } from './LoadingBar';

describe('LoadingBar', () => {
  it('is a strip screen readers skip, with M3’s two moving segments — the box it sits on says it is busy', () => {
    const { container } = render(<LoadingBar />);
    const bar = container.querySelector('[aria-hidden="true"]');

    expect(bar).toBeInTheDocument();
    expect(bar?.children).toHaveLength(2);
    expect(bar).not.toHaveAttribute('role');
  });
});
