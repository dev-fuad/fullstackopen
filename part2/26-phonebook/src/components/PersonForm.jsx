const PersonForm = ({ name, phone, updateName, updatePhone, addPerson }) => (
  <form onSubmit={addPerson}>
    <div>
      name: <input name="new-name" value={name} onChange={updateName} />
      <br />
      phone: <input name="new-phone" value={phone} onChange={updatePhone} />
    </div>
    <div>
      <button type="submit">add</button>
    </div>
  </form>
)

export default PersonForm
