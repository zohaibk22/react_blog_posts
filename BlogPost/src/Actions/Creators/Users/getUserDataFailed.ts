export const getUserDataFailed = (err, userId) => {
    return {
        type: "FETCH_USER_DATA_FAILED",
        payload: { error: err, userId }
    }
}