import clsx from 'clsx';

/**
 * Tiny wrapper around clsx so components can compose conditional
 * Tailwind classes without importing clsx everywhere directly.
 */
export function cn(...inputs) {
  return clsx(...inputs);
}
