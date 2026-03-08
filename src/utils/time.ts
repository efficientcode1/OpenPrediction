/**
 * Time utilities for resolution deadlines and dispute windows.
 */

export function parseDisputeWindow(window: string): number {
  const match = window.match(/^(\d+)\s*(hour|hours|h|day|days|d)$/i);
  if (!match) {
    throw new Error(`Invalid dispute_window format: ${window}. Expected e.g. "24 hours" or "2 days"`);
  }
  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();
  if (unit.startsWith("h")) return value * 60 * 60 * 1000;
  if (unit.startsWith("d")) return value * 24 * 60 * 60 * 1000;
  throw new Error(`Unknown unit in dispute_window: ${unit}`);
}

export function isPastDeadline(deadline: string): boolean {
  return new Date(deadline).getTime() <= Date.now();
}

export function addDisputeWindow(deadline: string, window: string): Date {
  const ms = parseDisputeWindow(window);
  return new Date(new Date(deadline).getTime() + ms);
}

export function toISO8601(date: Date): string {
  return date.toISOString();
}
