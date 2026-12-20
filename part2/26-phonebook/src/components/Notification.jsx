const Notification = ({ message }) => {
  if (!message) {
    return null
  }

  return (
    <div className="success">
      <span>{message}</span>
    </div>
  )
}

export default Notification
