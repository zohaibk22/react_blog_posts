export const getUserDataFetch= (userId) => {
    return {
        type: "FETCH_USER_DATA",
        payload: { userId }
    }
}