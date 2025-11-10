import { forwardRef, useImperativeHandle, useState } from 'react'
import { Button } from 'react-bootstrap'
const Togglable = forwardRef((props, ref) => {
    const [visible, setVisible] = useState(false)

    const showWhenVisible = { display: visible ? '' : 'none' }
    const showWhenInvisible = { display: visible ? 'none' : '' }

    const toggleVisibility = () => {
        setVisible(!visible)
    }

    useImperativeHandle(ref, () => {
        return {
            toggleVisibility,
        }
    })
    return (
        <div>
            <div style={showWhenInvisible}>
                <Button variant="primary" onClick={() => setVisible(true)}>
                    {props.buttonLabel}
                </Button>
            </div>
            <div style={showWhenVisible}>{props.children}</div>
            <div style={showWhenVisible}>
                <Button variant="dark" onClick={() => setVisible(false)}>
                    cancel
                </Button>
            </div>
        </div>
    )
})

export default Togglable
