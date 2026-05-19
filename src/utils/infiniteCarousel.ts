/** Keep index inside the middle copy of a triple-buffered loop (length = setLength). */
export function normalizeToMiddleSet(extIndex: number, setLength: number): number {
  if (setLength <= 0) return 0
  let idx = extIndex
  while (idx < setLength) idx += setLength
  while (idx >= setLength * 2) idx -= setLength
  return idx
}

export function logicalIndexFromExtended(extIndex: number, setLength: number): number {
  return normalizeToMiddleSet(extIndex, setLength) - setLength
}

export function extendedIndexFromLogical(logicalIndex: number, setLength: number): number {
  return setLength + logicalIndex
}
