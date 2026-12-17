

const Make = ({ make }) => {
  return (
    <div className="make-info text-center px-2">
      <img src={make?.logo} alt="mercredes car" />
      <a href="" className="hover:bg-orange-800 hover:text-white rounded-full px-8 py-1 inline-block w-full mt-2 text-sm font-normal border border-gray-300 shadow-sm bg-white">{make?.brandName}</a>
    </div>
  )
}

export default Make