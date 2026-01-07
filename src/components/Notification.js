import React from 'react'

function Notification() {
  const hasMessages = true;
  return (
    <div>
      {hasMessages && <p>You have an message</p>}
    </div>
  )
}

export default Notification