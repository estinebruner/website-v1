import type { Access, CollectionConfig } from "payload"

export type AdminRole = "admin" | "press-bot"

// Full admins can do everything. A "press-bot" account exists only so an
// automated job (for example, one that reads Google Alerts) can submit new
// press items as drafts using an API key. It cannot sign in to /admin,
// publish, edit, or delete anything, or see other accounts.
export const isFullAdminUser = (user: unknown): boolean => {
  const u = user as { collection?: string; role?: AdminRole } | null | undefined
  return u?.collection === "admins" && u.role !== "press-bot"
}

export const isFullAdmin: Access = ({ req }) => isFullAdminUser(req.user)

export const Admins: CollectionConfig = {
  slug: "admins",
  labels: { singular: "Admin", plural: "Admins" },
  access: {
    // Payload's "create first admin" screen still works on an empty database.
    admin: ({ req }) => isFullAdminUser(req.user),
    create: isFullAdmin,
    delete: isFullAdmin,
    read: ({ req }) => (isFullAdminUser(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: isFullAdmin,
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "role"],
  },
  auth: {
    // API keys are only turned on per account, from that account's settings.
    useAPIKey: true,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    },
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "admin",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Press bot (can only submit draft press items)", value: "press-bot" },
      ],
      access: {
        // Only full admins can change roles.
        update: ({ req }) => isFullAdminUser(req.user),
      },
    },
  ],
}
