const failedBlogPost = (error) => ({
    type: "FETCH_DATA_FAILED",
    payload: error
})

export default failedBlogPost