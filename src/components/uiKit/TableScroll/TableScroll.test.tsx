import { Table } from '@mantine/core';

import { render, screen } from '@/test';

import { TableScroll } from './TableScroll';
import tableCss from './TableScroll.module.css?raw';

function Demo({ loading }: { loading?: boolean }) {
  return (
    <TableScroll minWidth={480} loading={loading}>
      <Table>
        <Table.Tbody>
          <Table.Tr>
            <Table.Td>Aziz Karimov</Table.Td>
          </Table.Tr>
        </Table.Tbody>
      </Table>
    </TableScroll>
  );
}

describe('TableScroll', () => {
  it('makes the scroll area a named region keyboard users can focus', () => {
    render(<Demo />);
    const region = screen.getByRole('region', { name: 'Table content' });

    expect(region).toHaveAttribute('tabindex', '0');
    expect(region).toContainElement(screen.getByText('Aziz Karimov'));
  });

  it('takes its own region name', () => {
    render(
      <TableScroll minWidth={480} label="Orders">
        <Table />
      </TableScroll>,
    );
    expect(screen.getByRole('region', { name: 'Orders' })).toBeInTheDocument();
  });

  it('marks the table busy with the loading bar while new rows load', () => {
    const { rerender } = render(<Demo loading />);
    const frame = screen.getByRole('region').closest<HTMLElement>('[aria-busy]')!;

    expect(frame).toHaveAttribute('aria-busy', 'true');
    expect(frame).toHaveAttribute('data-loading');
    expect(frame.querySelector(':scope > [aria-hidden]')).toBeInTheDocument();

    rerender(<Demo />);
    expect(frame).not.toHaveAttribute('aria-busy');
    expect(frame.querySelector(':scope > [aria-hidden]')).not.toBeInTheDocument();
  });

  // Light's elevated card read as a white rim around a table: a card holding one is flat, with the rows' hairline
  it("gives the card around a table the rows' hairline edge and no shadow, in both schemes", () => {
    const rule = /:global\(\.mantine-Paper-root\):has\(\.frame\) \{([^}]*)\}/.exec(tableCss)?.[1] ?? '';
    expect(rule).toContain('--m3-card-edge: var(--m3-outline-variant);');
    expect(rule).toContain('--m3-card-shadow: none;');
  });
});
