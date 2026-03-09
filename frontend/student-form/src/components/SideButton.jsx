function SideButton({ buttonname, action }) {

  return (
    <div
      onClick={action}
      className="px-4 py-2 rounded-lg hover:bg-green-500 hover:text-white cursor-pointer transition text-gray-700"
    >
      {buttonname}
    </div>
  );
}

export default SideButton;