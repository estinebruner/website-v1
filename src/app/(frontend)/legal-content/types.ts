export type LegalBlock =
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "defs"; colon?: boolean; items: Array<{ term: string; text: string }> }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "clause"; num: string; level: number; text: string }

export interface LegalDocument {
  title: string
  subtitle: string
  details: string[]
  blocks: LegalBlock[]
}
