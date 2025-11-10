import { configureStore } from '@reduxjs/toolkit'
import notificationReducer from './reducers/notificationReducer'
import errorMessageReducer from './reducers/errorMessageReducer'
import blogsReducer from './reducers/blogsReducer'
import userReducer from './reducers/userReducer'
const store = configureStore({
    reducer: {
        notification: notificationReducer,
        errorMessage: errorMessageReducer,
        blogs: blogsReducer,
        user: userReducer,
    },
})

export default store
