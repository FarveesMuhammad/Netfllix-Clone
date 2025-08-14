import LoginForm from "../component/LoginForm";
import bgImage from '../assets/bannerbg.jpeg';
import netflixLogo from '../assets/Netflix_2015_logo.svg.png';
import  Footer  from "../component/Footer";

const Login = () => {
  return (
    <div className="flex flex-col bg-black text-white relative min-h-screen">
    
      <div className="px-32 py-5 min-h-[100vh] flex-grow relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="flex items-center justify-between relative z-10">
          <img src={netflixLogo} alt="Netflix Logo" className="h-12" />
        </div>
      </div>

     
      <div className="flex mt-24 justify-center min-h-screen absolute inset-0">
   
        <div className="absolute bg-black opacity-70 w-[450px] h-[80vh] rounded-sm"></div>
        
     
        <div className="relative z-10">
          <LoginForm />
        </div>
      </div>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Login;
