import { useState } from 'react'
import { Form, Row, Col, Button } from 'react-bootstrap'
const CommentForm = ({ addCommentHandler }) => {
    const [comment, setComment] = useState('')
    const submitHandler = (event) => {
        event.preventDefault()
        addCommentHandler(comment)
        setComment('')
    }
    return (
        <Form onSubmit={submitHandler} style={{ marginBottom: '10px' }}>
            <Row>
                <Col sm={10}>
                    <Form.Control
                        type="text"
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                    />
                </Col>
                <Col sm={2}>
                    <Button
                        style={{ marginTop: '0' }}
                        variant="secondary"
                        type="submit"
                    >
                        add comment
                    </Button>
                </Col>
            </Row>
        </Form>
    )
}

export default CommentForm
