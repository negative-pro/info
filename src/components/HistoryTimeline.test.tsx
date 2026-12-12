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
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('أيوب بدري')
    expect(screen.queryByText('المصدر')).not.toBeInTheDocument()
    expect(screen.getByText('المتهم البريء')).toBeInTheDocument()
    expect(screen.getByText('1994')).toBeInTheDocument()
    expect(screen.getByText('1972')).toBeInTheDocument()
    await user.click(screen.getByText('1972'))
    expect(screen.getByText('صح النوم')).toBeVisible()
    expect(screen.getByText('المخدوعون')).toBeVisible()
    await user.click(screen.getByText('1994'))
    expect(screen.getByText('نهاية رجل شجاع')).toBeVisible()
    expect(screen.getByText('حمام القيشاني')).toBeVisible()
    expect(screen.queryByText('2004')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'لبنان' }))
    expect(screen.getByText('مغامرات إلياس مبروك')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('مغامرات إلياس مبروك')
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('البداية في لبنان')
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('لم أجد أسماء ممثلين موثقة')
    expect(screen.getByText('نادين لبكي، ياسمين المصري، جوانا مكرزل')).toBeInTheDocument()
    expect(screen.queryByText('المتهم البريء')).not.toBeInTheDocument()
    expect(screen.getByText('1998')).toBeInTheDocument()
    await user.click(screen.getByText('1998'))
    expect(screen.getByText('بيروت الغربية')).toBeVisible()
    expect(screen.getByText('أشباح بيروت')).toBeVisible()
    expect(screen.getByText('1999')).toBeInTheDocument()
    expect(screen.queryByText('2011')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem').length).toBe(9)
  })
})
