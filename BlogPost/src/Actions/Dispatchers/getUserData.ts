import jsonPlaceHolder from "../../API/jsonPlaceHolder"
import { getUserDataFailed } from "../Creators/Users/getUserDataFailed"
import { getUserDataFetch } from "../Creators/Users/getUserDataFetch"
import { getUserDataSuccess } from "../Creators/Users/getUserDataSuccess"
import { userAlreadyExists } from "../Creators/Users/UserAlreadyExists"

export const getUserData = (userId) => {
    return async (dispatch, getState) => {
        const state = getState()
        console.log(userId, "USER ID IN DISPATCHER")
        console.log(state.user, "STATE VAL")
        
        // Check if user data already exists
        if (state.user['curr_user'][`${userId}`]) {
            dispatch(userAlreadyExists())
            console.log("USER DATA ALREADY EXISTS IN STATE, NO FETCH NEEDED")
            return
        }
        
        // Check if request is already pending
        if (state.user.pendingUserIds.includes(userId)) {
            console.log(`USER ${userId} FETCH ALREADY IN PROGRESS, SKIPPING`)
            return
        }
        
        dispatch(getUserDataFetch(userId))
        try {
            const data = await jsonPlaceHolder(`users/${userId}`)
            // console.log(data, "USER DATA IN DISPATCHER")
            dispatch(getUserDataSuccess(data.data))
        }
        catch(error){
            dispatch(getUserDataFailed(error, userId))
        }
    }
}