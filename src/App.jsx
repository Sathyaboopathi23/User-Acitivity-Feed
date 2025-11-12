import React from 'react'
import ActivityFeed from './components/ActivityFeed'
import activities from './components/activities'

const App = () => {
  return (
    <div style={{padding:"50px"}}>
      <h1>User Activity Feed</h1>
      <ActivityFeed activities={activities}/>
    </div>
  )
}

export default App