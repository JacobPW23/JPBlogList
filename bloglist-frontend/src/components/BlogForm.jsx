import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
const BlogForm = (props) => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [url, setUrl] = useState('')

    const submitHandler = (event) => {
        event.preventDefault()
        setTitle('')
        setAuthor('')
        setUrl('')
        props.createHandler({ title, author, url })
    }
    return (
        <div>
            <h2>create new</h2>
            <Form onSubmit={submitHandler}>
                <Form.Group>
                    <Form.Label>title:</Form.Label>
                    <Form.Control
                        type="text"
                        value={title}
                        onChange={({ target }) => setTitle(target.value)}
                        id="blog-title"
                        data-testid="blog-title"
                    />
                </Form.Group>
                <Form.Group>
                    <Form.Label>author:</Form.Label>
                    <Form.Control
                        type="text"
                        value={author}
                        onChange={({ target }) => setAuthor(target.value)}
                        id="blog-author"
                        data-testid="blog-author"
                    />
                </Form.Group>
                <Form.Group>
                    <Form.Label>url:</Form.Label>
                    <Form.Control
                        type="text"
                        value={url}
                        onChange={({ target }) => setUrl(target.value)}
                        id="blog-url"
                        data-testid="blog-url"
                    />
                </Form.Group>
                <Form.Group>
                    <Button variant="primary" type="submit">
                        create
                    </Button>
                </Form.Group>
            </Form>
        </div>
    )
}

export default BlogForm
