import type { EditDocument, Operation } from '@/types/operations'

/** Assembles the serializable edit recipe */
export function buildEditDocument(
  source: EditDocument['source'],
  operations: Operation[],
): EditDocument {
  return { version: 1, source, operations }
}
