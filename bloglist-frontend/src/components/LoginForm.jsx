import { Form, Button, Row, Col, Container } from 'react-bootstrap'
const LoginForm = ({
    password,
    username,
    handleSubmit,
    handlePasswordChange,
    handleUsernameChange,
}) => {
    return (
        <div>
            <Container>
                <h2>log in to application</h2>

                <Row>
                    <Col sm={5}>
                        <Form className="mb-3" onSubmit={handleSubmit}>
                            <Form.Group>
                                <Form.Label>username</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="username"
                                    value={username}
                                    onChange={handleUsernameChange}
                                    data-testid="username"
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label>password</Form.Label>
                                <Form.Control
                                    type="password"
                                    value={password}
                                    onChange={handlePasswordChange}
                                    data-testid="password"
                                />
                            </Form.Group>

                            <Form.Group>
                                <Button variant="primary" type="submit">
                                    login
                                </Button>
                            </Form.Group>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default LoginForm
