import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import HistoryTimeline from './HistoryTimeline'

describe('HistoryTimeline', () => {
  it('switches countries and shows their own chronological milestones', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><HistoryTimeline/></MemoryRouter>)
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('1926')
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('بداية التلفزيون في العالم')
    expect(screen.getAllByRole('listitem')[0]).toHaveClass('history-world-origin')
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('المتهم البريء')
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('البداية في سوريا')
    expect(screen.queryByText('المصدر')).not.toBeInTheDocument()
    expect(screen.getByText('المتهم البريء')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'لبنان' }))
    expect(screen.getByText('مغامرات إلياس مبروك')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('مغامرات إلياس مبروك')
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('البداية في لبنان')
    expect(screen.queryByText('المتهم البريء')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBe(7)
  })
})
