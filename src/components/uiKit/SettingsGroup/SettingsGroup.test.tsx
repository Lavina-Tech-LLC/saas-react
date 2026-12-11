import { Switch } from '@mantine/core';

import { CreditCardIcon, DeleteIcon, DomainIcon, MailIcon, NotificationsIcon } from '@/components/uiKit/Icon';
import { SettingsRow } from '@/components/uiKit/SettingsRow';
import { render, screen, within } from '@/test';

import { SettingsGroup } from './SettingsGroup';

const rowsIn = (list: HTMLElement) => within(list).getAllByRole('listitem');

describe('SettingsGroup', () => {
  // LM3 §13: the group's heading sits on the page (an h2), its helper line under it, over the rows
  it('heads its rows with a section heading and a helper line, and names their list after it', () => {
    render(
      <SettingsGroup title="Notifications" description="Where we tell you about new orders">
        <SettingsRow icon={MailIcon} label="Email" value="aziz@example.com" onClick={() => {}} />
        <SettingsRow icon={NotificationsIcon} label="Push notifications" action={(aria) => <Switch {...aria} />} />
      </SettingsGroup>,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getByText('Where we tell you about new orders')).toBeInTheDocument();
    const rows = rowsIn(screen.getByRole('list', { name: 'Notifications' }));
    expect(rows).toHaveLength(2);
    expect(within(rows[0]).getByRole('button', { name: /Email/ })).toHaveTextContent('aziz@example.com');
    expect(within(rows[1]).getByRole('switch', { name: 'Push notifications' })).toBeInTheDocument();
  });

  it('shows just its rows, with no heading, when it has no title', () => {
    render(
      <SettingsGroup>
        <SettingsRow icon={MailIcon} label="Email" value="aziz@example.com" />
      </SettingsGroup>,
    );

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    const list = screen.getByRole('list');
    expect(list).not.toHaveAccessibleName();
    expect(rowsIn(list)[0]).toHaveTextContent('Email');
  });

  // A member sees fewer settings than the owner: rows can be left out, and a group left with none goes too
  it('leaves out the rows that are not shown, and the whole group, heading too, when none are', () => {
    const settings = (isOwner: boolean) => (
      <>
        <SettingsGroup title="Workspace">
          <SettingsRow icon={DomainIcon} label="Name" value="Acme Inc" onClick={() => {}} />
          {isOwner && <SettingsRow icon={CreditCardIcon} label="Billing" value="Pro plan" onClick={() => {}} />}
        </SettingsGroup>
        <SettingsGroup title="Danger zone">
          {isOwner && <SettingsRow icon={DeleteIcon} danger label="Delete workspace" onClick={() => {}} />}
        </SettingsGroup>
      </>
    );
    const { rerender } = render(settings(true));
    expect(rowsIn(screen.getByRole('list', { name: 'Workspace' }))).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Danger zone' })).toBeInTheDocument();

    rerender(settings(false));
    expect(rowsIn(screen.getByRole('list', { name: 'Workspace' }))).toHaveLength(1);
    expect(screen.queryByRole('heading', { name: 'Danger zone' })).not.toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Danger zone' })).not.toBeInTheDocument();
  });
});
