import { combineReducers } from "../../node_modules/redux/dist/redux";
import { postsReducer } from "./postsReducer";
import testReducerFunc from "./testReducer";
import { userReducer } from "./userReducer";

export default combineReducers({
  testReducer: testReducerFunc,
  posts: postsReducer,
  user: userReducer
});
