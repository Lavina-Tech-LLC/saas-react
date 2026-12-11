import { Avatar, Group, Stack, Text, Tooltip, UnstyledButton, type AvatarProps, type TextProps } from '@mantine/core';
import { useState, type ReactNode } from 'react';

import classes from './CellText.module.css';

interface CellTextProps extends TextProps {
  children: ReactNode;
}

/** LM3 §14 — a cell's main line, whole and on one line. Names take `fw={600}`; a CellSubtext holds the detail.
 *  `cutAt`: a free-text value that can run long (a company's name) is cut with "…" past this many pixels. */
export function CellText({ children, className, cutAt, ...props }: CellTextProps & { cutAt?: number }) {
  const text = { fz: 'sm', ...props, className: [classes.text, className].filter(Boolean).join(' ') };
  return cutAt ? (
    <CutText {...text} maw={cutAt}>
      {children}
    </CutText>
  ) : (
    <Text {...text}>{children}</Text>
  );
}

/** The cut value, whole in a tooltip while the pointer is on it — only when it is cut off (as an option's name). */
function CutText({ children, ...props }: CellTextProps) {
  const [cut, setCut] = useState(false);
  return (
    <Tooltip label={children} opened={cut} position="top-start" multiline maw={360}>
      <Text
        {...props}
        truncate="end"
        onMouseEnter={(event) => setCut(event.currentTarget.scrollWidth > event.currentTarget.clientWidth)}
        onMouseLeave={() => setCut(false)}
      >
        {children}
      </Text>
    </Tooltip>
  );
}

/** The dimmed secondary line under a CellText. */
export function CellSubtext({ children, className, ...props }: CellTextProps) {
  return (
    <Text fz="xs" fw={400} c="dimmed" {...props} className={[classes.text, className].filter(Boolean).join(' ')}>
      {children}
    </Text>
  );
}

/** Cropped to the square (a person's photo), or whole in its frame (a product shot or a logo on white). */
export type CellImageFit = 'cover' | 'contain';

interface CellImageProps {
  name: string;
  src?: AvatarProps['src'];
  fit?: CellImageFit;
}

/** The row's picture, or the name's initials while there is none. `fit="contain"`: the whole picture in a frame (grey in
 *  light, white in dark), its white canvas melting into it — for product shots and logos. */
export function CellImage({ name, src, fit = 'cover' }: CellImageProps) {
  return (
    <Avatar
      src={src}
      name={name}
      alt={name}
      size={48}
      radius="sm"
      className={src && fit === 'contain' ? classes.picture : undefined}
    />
  );
}

interface CellNameProps {
  name: string;
  detail?: ReactNode;
  src?: AvatarProps['src'];
  /** In place of the photo, when the record's picture isn't one: a wide logo shown whole (48px tall, a photo's `sm`
   *  corners), an icon as the theme's 48px `tile` ThemeIcon (its own corners, LM3 §4). `false` for a row without one. */
  picture?: ReactNode;
  /** How the photo fills its square: `cover` (people, the default) or `contain` (product shots and logos, whole). */
  fit?: CellImageFit;
  /** The row's main action (its row press): the name becomes a button for it — the keyboard path to the record. */
  onOpen?: () => void;
}

/** The lead cell of a people or product row: the picture, then the name over its detail (email, SKU). */
export function CellName({ name, detail, src, picture, fit, onOpen }: CellNameProps) {
  return (
    <Group gap="sm" wrap="nowrap">
      {picture ?? <CellImage name={name} src={src} fit={fit} />}
      <Stack gap="3xs" miw={0}>
        <CellText fw={600}>
          {onOpen ? (
            <UnstyledButton className={classes.open} onClick={onOpen}>
              {name}
            </UnstyledButton>
          ) : (
            name
          )}
        </CellText>
        {detail && <CellSubtext>{detail}</CellSubtext>}
      </Stack>
    </Group>
  );
}
