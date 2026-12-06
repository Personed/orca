import type { RuntimeFileOpenPosition } from '../../shared/file-access/runtime-editor-file-open'
import { getOptionalPositiveIntegerFlag } from '../arguments/flags'
import { RuntimeClientError } from '../runtime/connection/types'

export function getFileOpenPosition(
  flags: Map<string, string | boolean>
): RuntimeFileOpenPosition | undefined {
  const line = getOptionalPositiveIntegerFlag(flags, 'line')
  const column = getOptionalPositiveIntegerFlag(flags, 'column')
  if (line === undefined) {
    if (column !== undefined) {
      throw new RuntimeClientError('invalid_argument', '--column requires --line.')
    }
    return undefined
  }
  return column === undefined ? { line } : { line, column }
}
