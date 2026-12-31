function ProfileCard() {

   

    return (
        <div className="w-[300px] ml-150 mt-50 bg-white shadow-lg rounded-xl p-6 border border-gray-200">
            <div className="border border rounded-lg w-[250px] h-[100px] bg-gradient-to-r from-green-500 to white-500"></div>
            <h1 className="text-lg font-bold text-gray=800 mb-2">Welcome</h1>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Name: Meenakshi
            </h2>

            <p className="text-gray-600">
                Email: meenakshi@gmail.com
            </p>

        </div>
    )
}
export default ProfileCard;