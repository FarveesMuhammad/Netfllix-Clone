import bgimg from "../assets/bannerbg.jpeg";
import { useAuth } from "../context/AuthContext";
const Nav = () => {

  const {currentUser , logout} = useAuth()

  const handleAuthClick = () =>{
    if(currentUser){
      logout()
    }else{
      window.location.href = '/'
    }
  }

  
  
  return (
    <>
      <div className="px-30 py-5 bg-black text-white z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${bgimg})` }}
        ></div>
        <div className="relative z-0">
          <div className="flex justify-between items-center">
            <div className="text-5xl font-bold text-red-600">NETFLIX</div>
            <div className=" flex">
              <div>
                <select
                  className="rounded pr-20 border p-1 mr-2 border-gray-500"
                  name=""
                  id=""
                >
                  <option className="text-black" value="English">
                    English
                  </option>
                  <option className="text-black" value="Arabic">
                    Arabic
                  </option>
                </select>
              </div>
              <button className="bg-red-600 px-5 py-1 rounded" onClick={handleAuthClick}>{currentUser ? "Logout" : "Sign In"}</button>
            </div>
          </div>
          <div className="py-60 flex flex-col items-center ">
            <div className="text-6xl font-bold w-150 text-center ">
              Unlimited movies,TV shows and more
            </div>
            <div className="py-5 font-bold text-[18px]">
              Starts at NOK 99. Cancel at any time.
            </div>
            <p className="py-0 text-[18px]">
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>
            <div className="py-5">
              <input
                className="border p-4 border-gray-500 pr-50 mr-5"
                type="text"
                placeholder="Email Address"
              />
              <button className="bg-red-600 p-4 px-15 rounded font-bold">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;