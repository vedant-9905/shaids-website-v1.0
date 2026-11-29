import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isValid, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates that a URL uses a safe protocol (http, https, mailto, or relative path).
 * Prevents `javascript:` or unsafe URI injection in dynamic CMS links.
 */
export function sanitizeSafeUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:")
  ) {
    return trimmed;
  }
  return undefined;
}

/**
 * Formats ISO date strings (e.g. "2026-03-15") into human-readable dates,
 * leaving non-ISO freeform strings (e.g. "2026", "Date TBA") intact.
 */
export function formatDisplayDate(
  dateStr?: string | null,
  endDateStr?: string | null,
  pattern = "MMM d, yyyy"
): string {
  if (!dateStr) return "Date TBA";
  const formatSingle = (val: string) => {
    const trimmed = val.trim();
    if (!/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed;
    const parsed = parseISO(trimmed);
    return isValid(parsed) ? format(parsed, pattern) : trimmed;
  };

  const startFormatted = formatSingle(dateStr);
  if (endDateStr && endDateStr.trim() && endDateStr.trim() !== dateStr.trim()) {
    return `${startFormatted} – ${formatSingle(endDateStr)}`;
  }
  return startFormatted;
}
