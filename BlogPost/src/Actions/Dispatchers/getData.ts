import jsonPlaceHolder from "../../API/jsonPlaceHolder";
import failedBlogPost from "../Creators/failedBlogPost";
import getPostData from "../Creators/getBlogPosts";
import successBlogPost from "../Creators/successBlogPosts";

export const getData = () => {
  return async function (dispatch, getState) {
    try {
      dispatch(getPostData());
      const data = await jsonPlaceHolder.get("/posts");
      // console.log(data);
      dispatch(successBlogPost(data));
    } catch (error) {
      dispatch(failedBlogPost(error));
    }
  };
};
