import { connect } from "react-redux"
import PostList from "./PostList"
import { getData } from "../../../Actions/Dispatchers/getData"

export const mapStateToProps = (state) => {
    return {
        test: 'state',
        postData: state.posts.data
    }

}

export const PostListContainer =  connect(mapStateToProps, { getData })(PostList)

 