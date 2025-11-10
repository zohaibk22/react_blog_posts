const testDataDefaultState = {
  testData: [
    {
      id: 1,
    },
    {
      id: 2,
    },
    {
      id: 3,
    },
    {
      id: 4,
    },
  ],
  blogData: null,
};

const testReducerFunc = (state = testDataDefaultState, action: any) => {
  // console.log(action, "ACTION");
  //   if (action?.type === "FETCH_DATA_SUCCESS") {
  //     return {
  //       ...testDataDefaultState,
  //       blogData: action?.payload,
  //     };
  //   }
  return testDataDefaultState;
};

export default testReducerFunc;
