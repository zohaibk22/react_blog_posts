const initialState = {
    curr_user: {},
    loading: false,
    error: false,
    pendingUserIds: [] // Track which user IDs are currently being fetched
}


export const userReducer = (state = initialState, action) => {
    switch(action?.type){
        case 'FETCH_USER_DATA': {
            return {
                ...state,
                loading: true,
                pendingUserIds: [...state.pendingUserIds, action.payload.userId]
            }
        }
        case 'FETCH_USER_DATA_SUCCESS': {
            return {
                ...state,
                loading: false,
                curr_user: {
                    ...state.curr_user,
                    // action.payload.id: action.payload
                    [action.payload.id]: action.payload,
                },
                pendingUserIds: state.pendingUserIds.filter(id => id !== action.payload.id)
            }

        }
        case 'FETCH_USER_DATA_FAILED': {
            return {
                ...state,
                loading: false,
                error: action.payload.error,
                pendingUserIds: state.pendingUserIds.filter(id => id !== action.payload.userId)
            }

        }
        case 'USER_ALREADY_EXISTS': {
            return {
                ...state,
                loading: false
            }
        }
           
        default: {
            return state
        }
    }
}
    