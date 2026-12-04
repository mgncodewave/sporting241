import { z } from "zod";

export const profiles = ["parent", "jeune", "athlete", "ecole", "sponsor", "presse", "autre"] as const;
export const profileLabels: Record<(typeof profiles)[number], string> = {
  parent: "Parent",
  jeune: "Jeune",
  athlete: "Athlète",
  ecole: "École, commune ou entreprise",
  sponsor: "Sponsor ou institution",
  presse: "Presse et média",
  autre: "Autre",
};

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Indiquez votre nom.").max(80, "Nom trop long."),
    phone: z.string().trim().max(30).regex(/^[+\d\s().-]*$/, "Numéro invalide.").optional().default(""),
    email: z.string().trim().max(120).optional().default(""),
    profile: z.enum(profiles, { message: "Choisissez un profil." }),
    message: z.string().trim().min(10, "Votre message doit faire au moins 10 caractères.").max(1000, "Message limité à 1000 caractères."),
    consent: z.literal(true, { message: "Le consentement est nécessaire pour vous répondre." }),
    website: z.string().max(0).optional().default(""), // champ piège
  })
  .refine((d) => d.phone.length >= 6 || z.email().safeParse(d.email).success, {
    path: ["phone"],
    message: "Indiquez un téléphone ou un e-mail valide.",
  });

export type ContactInput = z.infer<typeof contactSchema>;
