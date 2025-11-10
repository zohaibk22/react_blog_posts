export const getUserDataSuccess = (data) => {
    // console.log(data, "DAAAAATTTTTTAAAAAAAA")
    return {
        type: 'FETCH_USER_DATA_SUCCESS',
        payload: data
    }
}