/**
 * Icons of the dashboard: the shared bpl-tools set, with two of them replaced.
 *
 * bpl-tools shows an open padlock on the "Upgrade Pro" button and a crown on "Upgrade to Pro". This free
 * plugin has no locked features, so both links use a plain up arrow instead (WordPress.org guideline 5).
 * bpl-tools itself is not edited: webpack.config.js points its Admin/utils/icons imports to this file.
 */
export * from '../../bpl-tools/Admin/utils/icons';

export const upgradeProIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 11 13' fill='none' stroke='currentColor' strokeLinecap='round' strokeLinejoin='round'>
	<path d='M5.5 11.5V1.5M1.5 5.5L5.5 1.5L9.5 5.5' />
</svg>;

export const crownIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={1.8} strokeLinecap='round' strokeLinejoin='round'>
	<path d='M12 20V4M5 11l7-7 7 7' />
</svg>;
