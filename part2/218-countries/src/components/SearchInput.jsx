const SearchInput = ({ value, onChange }) => {
  const updateValue = (event) => onChange(event.target.value)

  return (
    <>
      find countries <input name="search" value={value} onChange={updateValue} />
    </>
  )
}

export default SearchInput
