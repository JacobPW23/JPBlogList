import React from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../src/components/Blog'

describe('<Blog />', () => {
    test('renders content', () => {
        const newBlog = {
            title: 'React-testing library is nice',
            author: 'Linus Torvalds',
            url: 'https://www.sometesturl',
            likes: 40,
        }

        const { container } = render(<Blog blog={newBlog} />)

        const baseElement = container.querySelector('.blog')
        expect(baseElement).toBeDefined()
        expect(baseElement).not.toHaveStyle('display:none')
        const extendedElement = container.querySelector('.extended-info')
        expect(extendedElement).toBeDefined()
        expect(extendedElement).toHaveStyle('display:none')
    })

    test('clicking the button makes url and likes visible', async () => {
        const newBlog = {
            title: 'React-testing library is nice',
            author: 'Linus Torvalds',
            url: 'https://www.sometesturl',
            likes: 40,
        }

        const mockHandler = vi.fn()

        const { container } = render(<Blog blog={newBlog} />)

        const user = userEvent.setup()
        const button = screen.getByText('view')
        await user.click(button)
        const extendedElement = container.querySelector('.extended-info')
        expect(extendedElement).toBeDefined()
        expect(extendedElement).not.toHaveStyle('display:none')
    })

    test("clicking the button twice 'like' makes two handler calls", async () => {
        const newBlog = {
            title: 'React-testing library is nice',
            author: 'Linus Torvalds',
            url: 'https://www.sometesturl',
            likes: 40,
        }

        const mockHandler = vi.fn()

        const { container } = render(
            <Blog blog={newBlog} handleLike={mockHandler} />
        )

        const user = userEvent.setup()
        const button = screen.getByText('like')
        await user.click(button)
        await user.click(button)

        expect(mockHandler.mock.calls).toHaveLength(2)
    })
})
