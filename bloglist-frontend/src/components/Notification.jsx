import { useSelector } from 'react-redux'
import { Alert } from 'react-bootstrap'
const Notification = (props) => {
    const notification = useSelector((state) => state.notification)
    if (notification === null || notification == '') return null
    return (
        <div className="container">
            {notification && <Alert variant="success">{notification}</Alert>}
        </div>
    )
}

export default Notification
