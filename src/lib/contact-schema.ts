import { z } from "zod";

export const inquiryTypes = [
  "Account opening",
  "Trading & platforms",
  "IPO / Sovereign Gold Bonds",
  "Portfolio Management Services",
  "Depository services",
  "Feedback",
  "Other",
] as const;

export const productInterests = ["Equity", "Equity Derivatives", "IPO", "Bonds", "Depository Services", "All", "Others"] as const;

export const contactSchema = z
  .object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .refine((v) => v === "" || /^[+\d][\d\s-]{6,18}$/.test(v), "Please enter a valid phone number.")
    .optional()
    .default(""),
  type: z.enum(inquiryTypes, { message: "Please choose a topic." }),
  message: z.string().trim().max(2000, "Message is too long (max 2000 characters).").optional().default(""),
  /** Products of interest (account-opening enquiries). */
  interests: z.array(z.enum(productInterests)).max(productInterests.length).optional().default([]),
  consent: z.literal(true, { message: "Please confirm we may contact you about this inquiry." }),
  /** Honeypot — must stay empty. */
  company: z.string().max(0).optional().default(""),
  })
  .superRefine((v, ctx) => {
    // Account-opening enquiries can be sent without a message; everything else needs a few words.
    if (v.type !== "Account opening" && v.message.length < 10) {
      ctx.addIssue({ code: "custom", path: ["message"], message: "Please write at least 10 characters." });
    }
  });

export type ContactInput = z.input<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactInput, string>>;
