import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes safely without conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Builds a mailto: URL from contact form fields.
 */
export function buildMailtoUrl({
  to,
  name,
  email,
  message,
}: {
  to: string;
  name: string;
  email: string;
  message: string;
}): string {
  const cleanName = name.trim() || "Prospective Collaborator";
  const cleanEmail = email.trim() || "not-provided";
  const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
  const body = encodeURIComponent(
    `Hi,\n\n${message.trim() || "I'd love to discuss an AI / Full-Stack engineering opportunity."}\n\n---\nFrom: ${cleanName}\nReply-To: ${cleanEmail}`
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
