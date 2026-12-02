export function paginationControls(page: number, pageCount: number): (number | 'ellipsis')[] {
  const numbers = Array.from(new Set([1, pageCount, page - 1, page, page + 1].filter(number => number >= 1 && number <= pageCount))).sort((a, b) => a - b)
  const controls: (number | 'ellipsis')[] = []
  numbers.forEach((number, index) => {
    if (index > 0 && number - numbers[index - 1] > 1) controls.push('ellipsis')
    controls.push(number)
  })
  return controls
}
