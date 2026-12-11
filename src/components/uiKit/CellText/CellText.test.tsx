import { render, screen, userEvent } from '@/test';

import { CellImage, CellName, CellSubtext, CellText } from './CellText';

describe('CellText', () => {
  it('shows the whole value, with no hover title standing in for a cut-off one', () => {
    render(
      <>
        <CellText fw={600}>Refrigerated microcentrifuge Micro 220R</CellText>
        <CellSubtext>HT-M220R</CellSubtext>
      </>,
    );
    expect(screen.getByText('Refrigerated microcentrifuge Micro 220R')).not.toHaveAttribute('title');
    expect(screen.getByText('HT-M220R')).toBeInTheDocument();
  });

  it('shows a cut-off value whole in a tooltip under the pointer, and no tooltip while it fits', async () => {
    const LONG = 'Институт химии растительных веществ';
    const tooltip = () => document.querySelector('.mantine-Tooltip-tooltip');
    render(<CellText cutAt={180}>{LONG}</CellText>);
    await userEvent.hover(screen.getByText(LONG));
    expect(tooltip()).not.toBeInTheDocument();
    await userEvent.unhover(screen.getByText(LONG));

    // jsdom lays nothing out: make the text wider than its box
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400);
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(180);
    await userEvent.hover(screen.getByText(LONG));
    expect(tooltip()).toHaveTextContent(LONG);
    vi.restoreAllMocks();
  });

  it('draws the row image with the name’s initials while there is no picture', () => {
    render(<CellImage name="Aziz Karimov" />);
    expect(screen.getByText('AK')).toBeInTheDocument();
  });

  it('leads a row with its picture and the name over its detail', () => {
    render(<CellName name="Aziz Karimov" detail="aziz@example.com" />);
    expect(screen.getByText('AK')).toBeInTheDocument();
    expect(screen.getByText('Aziz Karimov')).toBeInTheDocument();
    expect(screen.getByText('aziz@example.com')).toBeInTheDocument();
  });

  it('takes a picture of its own in place of the photo, such as a wide logo', () => {
    render(<CellName name="SCION Instruments" detail="scion" picture={<img src="/logo.svg" alt="SCION logo" />} />);
    expect(screen.getByRole('img', { name: 'SCION logo' })).toBeInTheDocument();
    expect(screen.queryByText('SI')).not.toBeInTheDocument();
  });

  it('draws no picture when the row has none', () => {
    render(<CellName name="Website token" detail="ylmcp_…3f2a" picture={false} />);
    expect(screen.queryByText('WT')).not.toBeInTheDocument();
    expect(screen.getByText('Website token')).toBeInTheDocument();
  });

  it('makes the name the button for the row’s main action', async () => {
    const onOpen = vi.fn();
    render(<CellName name="Aziz Karimov" onOpen={onOpen} />);
    await userEvent.click(screen.getByRole('button', { name: 'Aziz Karimov' }));
    expect(onOpen).toHaveBeenCalledOnce();
  });

  // A product shot or a logo shows whole in its frame; a person's photo fills its square
  it('frames the picture only when it is shown whole', () => {
    const { container } = render(
      <>
        <CellName name="Centrifuge" src="/centrifuge.webp" fit="contain" />
        <CellName name="Dilnoza" src="/dilnoza.jpg" />
      </>,
    );
    const [product, person] = container.querySelectorAll('.mantine-Avatar-root');
    expect(product.className).toMatch(/picture/);
    expect(person.className).not.toMatch(/picture/);
  });
});
