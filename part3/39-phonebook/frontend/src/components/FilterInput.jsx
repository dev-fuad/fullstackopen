const FilterInput = ({ searchText, search }) => (
  <>
    Search: 
    <input name="search" value={searchText} onChange={search} />
  </>
)

export default FilterInput
