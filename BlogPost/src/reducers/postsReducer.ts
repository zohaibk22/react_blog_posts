const initialState = {
  dataFetching: false,
  data: null,
};

export const postsReducer = (state = initialState, action) => {
  switch (action?.type) {
    case "FETCH_DATA": {
      return {
        ...state,
        dataFetching: true,
      };
    }

    case "FETCH_DATA_SUCCESS": {
      return {
        ...state,
        dataFetching: false,
        data: action.payload.data,
      };
    }
    default: {
      return state;
    }
  }
};
