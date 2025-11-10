import React from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from '../src/components/BlogForm'

describe('<BlogForm />', () => {
    test('form calls the event handler with correct details', async () => {
        const newBlog = {
            title: 'React-testing library is nice',
            author: 'Linus Torvalds',
            url: 'https://www.sometesturl',
            likes: 40,
        }

        const mockHandler = vi.fn()

        const { container } = render(<BlogForm createHandler={mockHandler} />)

        const user = userEvent.setup()
        const button = screen.getByText('create')
        const inputAuthor = container.querySelector('#blog-author')
        const inputTitle = container.querySelector('#blog-title')
        const inputUrl = container.querySelector('#blog-url')
        await user.type(inputAuthor, 'Janas')
        await user.type(inputTitle, 'Janas life')
        await user.type(inputUrl, 'http://www.janas.eu')
        await user.click(button)

        expect(mockHandler.mock.calls[0][0].author).toBe('Janas')
        expect(mockHandler.mock.calls[0][0].title).toBe('Janas life')
        expect(mockHandler.mock.calls[0][0].url).toBe('http://www.janas.eu')
    })
})
