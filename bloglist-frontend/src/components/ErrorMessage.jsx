import { useSelector } from 'react-redux'
import { Alert } from 'react-bootstrap'
const ErrorMessage = (props) => {
    const errorMessage = useSelector((state) => state.errorMessage)
    if (errorMessage == null || errorMessage == '') return null
    return (
        <div className="container">
            {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
        </div>
    )
}
export default ErrorMessage
