import React, { useState } from 'react'
import ActivityItem from './ActivityItem';

const ActivityFeed = ({activities}) => {
    const [showRecentOnly, setShowRecentOnly]=useState(false);

    const filteredActivities=showRecentOnly ? activities.filter((a)=>Date.now()-a.timestamp<24*60*60*1000) : activities
  return (
    <div>
        <button onClick={()=>setShowRecentOnly(!showRecentOnly)}>{showRecentOnly ? "Show All" : "Show Recent Only"}</button>

        {filteredActivities.length===0 ? (
            <p>No Recent activities</p>
        ) : (filteredActivities.map((activity)=>(
            <ActivityItem key={activity.id} activity={activity}/>
        )))}
    </div>
  )
}

export default ActivityFeed