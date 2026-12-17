import { User, Eye } from 'lucide-react';
import FormButton from '../components/FormButton';

const LoginPage = () => {
  return (
    <section className="w-full h-screen bg-[url('../../public/images/banner-bg.jpg')] bg-cover bg-center bg-no-repeat flex justify-center items-center">
      <form action="" className="border-3 border-orange-500 text-center bg-white p-4">
        <div className="logo mb-3 flex justify-center">
          <img src="../../public/images/partfinder.png" alt="partfinder logo" />
        </div>
        <h1 className="text-orange-500 text-2xl font-bold mb-4">
          Log in to your account
        </h1>
        <div className="input-wrapper relative w-full mb-3">
          <User className='absolute right-[7%] top-[50%] translate-y-[-50%]' color='#cccccc' size={20} />
          <input type="text" className='w-full px-3 py-2 border-2 border-[#cccccc] rounded-full bg-[#f2f2f2]' placeholder='Username' />
        </div>
        <div className="input-wrapper relative w-full">
          <Eye className='absolute right-[7%] top-[50%] translate-y-[-50%]' color='#cccccc' size={20} />
          <input type="text" className='w-full px-3 py-2 border-2 border-[#cccccc] rounded-full bg-[#f2f2f2]' placeholder='Password' />
        </div>
        <p className='text-end py-3'>Forget Password?</p>
        <FormButton className="text-lg font-medium rounded-full py-2 bg-orange-600 text-white text-center w-full cursor-pointer">
          Sign In
        </FormButton>
        <hr className='text-gray-300 mt-3' />
        <p className='mb-3 font-semibold text-orange-500'>Dont Have an account?</p>
        <FormButton className="text-lg font-medium rounded-full py-2 bg-black text-white text-center w-full cursor-pointer">
          Create Account
        </FormButton>
      </form>
    </section>
  );
}

export default LoginPage;
