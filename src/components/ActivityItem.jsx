import React from 'react'
import activities from './activities'

const ActivityItem = ({activity}) => {
    if(!activity) return null;
    const {type,user,details}=activity;

    if(type==="post"){
        return (
            <div>
                <strong>{user}</strong> posted: {details}
            </div>
        )
    } else if(type==="comment"){
        return (
            <div>
                <strong>{user}</strong> commented: {details}
            </div>
        )
    } else if(type==="like"){
        return (
            <div>
                <strong>{user}</strong> liked: {details}
            </div>
        )
    } else if(type==="follow"){
        return (
            <div>
                <strong>{user}</strong> followed: {details}
            </div>
        )
    } else {
        return (
            <div>Unknown activity type</div>
        )
    }
}

export default ActivityItem