import { createSlice } from '@reduxjs/toolkit'

const blogsSlice = createSlice({
    initialState: [],
    name: 'blogs',
    reducers: {
        setBlogs(state, action) {
            return action.payload.sort((a, b) => b.likes - a.likes)
        },
        addBlog(state, action) {
            state.push(action.payload)
            return state
        },
        removeBlog(state, action) {
            return state.filter(
                (b) => b.id.toString() !== action.payload.id.toString()
            )
        },
        updateBlog(state, action) {
            const updated = action.payload
            return state
                .map((blog) =>
                    blog.id.toString() !== updated.id.toString()
                        ? blog
                        : updated
                )
                .sort((a, b) => b.likes - a.likes)
        },
    },
})

export const { setBlogs, addBlog, removeBlog, updateBlog } = blogsSlice.actions
export const initializeBlogs = (blogs) => {
    return (dispatch) => {
        dispatch(setBlogs(blogs))
    }
}

export const newBlog = (blog) => {
    return (dispatch) => {
        dispatch(addBlog(blog))
    }
}

export const modifyBlog = (blog) => {
    return (dispatch) => {
        dispatch(updateBlog(blog))
    }
}

export const deleteBlog = (blog) => {
    return (dispatch) => {
        dispatch(removeBlog(blog))
    }
}
export default blogsSlice.reducer
