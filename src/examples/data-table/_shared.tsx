import type { Row } from '../components/DataTable'
import { Tag } from '../components/DataTable'

export type P = { state?: string }
export type Tone = Parameters<typeof Tag>[0]['tone']
/** A status column rendered as a tag, its tone looked up by value. */
export const tone = (map: Record<string, Tone>) => (key: string) => (row: Row) => <Tag tone={map[String(row[key])] ?? 'neutral'}>{row[key]}</Tag>
