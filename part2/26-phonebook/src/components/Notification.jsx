const Notification = ({ message, type }) => {
  if (!message) {
    return null
  }

  return (
    <div className={'notification ' + (type === 'error' ? 'error' : 'success')}>
      <span>{message}</span>
    </div>
  )
}

export default Notification
