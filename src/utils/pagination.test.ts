import { expect, it } from 'vitest'
import { paginationControls } from './pagination'

it('shows nearby pages and ellipses for skipped page ranges', () => {
  expect(paginationControls(1, 2)).toEqual([1, 2])
  expect(paginationControls(1, 10)).toEqual([1, 2, 'ellipsis', 10])
  expect(paginationControls(5, 10)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10])
  expect(paginationControls(10, 10)).toEqual([1, 'ellipsis', 9, 10])
})
