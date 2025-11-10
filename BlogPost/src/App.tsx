import { useState } from 'react'
import { connect } from 'react-redux'
import './App.css'
import reactLogo from './assets/react.svg'
import PostList from './Components/PostList/PostList/PostList'
import { PostListContainer } from './Components/PostList/PostList/PostListContainer'
import viteLogo from '/vite.svg'

export const App = ({state}) => {
  
  const [count, setCount] = useState(0)

  return (
    <>
      <PostListContainer />
    </>
  )
}

export const mapStateToProps = (state) => {
  // console.log(state, 'state')
  return {
    zoahib: state
  }

}

export default connect(mapStateToProps)(App)
