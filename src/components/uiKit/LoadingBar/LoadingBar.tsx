import classes from './LoadingBar.module.css';

/**
 * LM3 §24 — a box's data refreshing (TableScroll `loading`): M3's indeterminate linear indicator as a strip on the box's
 * top edge, drawn by CSS alone and hidden from screen readers — the box itself says it's busy (`aria-busy`). The
 * progress of a job (an upload, an import), with or without a value, is a LinearProgress.
 */
export function LoadingBar() {
  return (
    <span className={classes.bar} aria-hidden>
      <span className={classes.primary}>
        <span className={classes.inner} />
      </span>
      <span className={classes.secondary}>
        <span className={classes.inner} />
      </span>
    </span>
  );
}
