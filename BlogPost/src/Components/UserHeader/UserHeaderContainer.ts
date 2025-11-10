// UserHeader.container.js
import { connect } from 'react-redux'
import { getUserData } from '../../Actions/Dispatchers/getUserData'
import UserHeader from './UserHeader'

const mapStateToProps = (state, ownProps) => {
    return {
        userData: state.user.curr_user
    }
}

// Optional: mapDispatchToProps if you're not using object shorthand
// const mapDispatchToProps = {
//     getUserData
// }

export default connect(mapStateToProps, { getUserData })(UserHeader)