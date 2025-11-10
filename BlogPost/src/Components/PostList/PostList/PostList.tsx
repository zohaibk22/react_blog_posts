import { Component } from "react";
// @ts-ignore
import UserHeader from "../../UserHeader/UserHeaderContainer";

export class PostList extends Component {
  componentDidMount() {
    // console.log("did this run");
    this.props.getData();
  }

  renderList(){
    return this.props?.postData?.map((element) => (
          <div className={'item'} key={element.id}>
            <i className="large middle algined icon user" />
            <div className="content">
              <div className="description">
                <h2>{element.title}</h2>
                <p>{element.body}</p>
                
              </div>

            </div>
            <UserHeader userId={element.userId} />
          </div>
        ))}
  render() {
    // console.log(this.props, "PROPS");
    return (
      <>
        <div>Post List</div>
        <div className="ui relaxed divided list">{this.renderList()}</div>
      </>
    );
  }
}

export default PostList