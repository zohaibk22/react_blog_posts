import React, {Component} from 'react'

interface UserHeaderProps {
    userId: number;
    userData: any;
    getUserData: (userId: number) => void;
}

class UserHeader extends Component<UserHeaderProps> {
    constructor(props: any){
        super(props)
    }

    componentDidMount(): void {
        this.props.getUserData(this.props.userId)

    }

    render(){
        console.log(this.props, "PROPS")
        if (this.props.userData[this.props.userId]){
            return(<h1>{this.props.userData[this.props.userId].name}</h1>)
        }
        return(<h1>Loading....</h1>)
        
    }

}

export default UserHeader