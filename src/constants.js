// Shared constants.
// The "class" column is constrained at the database level (CHECK constraint),
// so this list MUST match supabase-setup.sql.

export const OBJECT_CLASSES = [
  'Safe',
  'Euclid',
  'Keter',
  'Thaumiel',
  'Neutralized',
  'Apollyon',
]

// Map a class string to a tailwind text-color class for the badge.
export const CLASS_COLORS = {
  Safe: 'bg-class-safe',
  Euclid: 'bg-class-euclid text-black',
  Keter: 'bg-class-keter',
  Thaumiel: 'bg-class-thaumiel',
  Neutralized: 'bg-class-neutralized',
  Apollyon: 'bg-class-apollyon border border-scp-red-bright',
}
