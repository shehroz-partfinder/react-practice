import { User, Eye } from 'lucide-react';
import FormButton from '../components/FormButton';
import { useState } from 'react';
import { validateUser } from '../api/auth';
import { Link, useNavigate } from 'react-router-dom';
import Spiral from "@/components/spiral";
import { showDevelopmentErrorMessages } from '../api/helpers';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    password: ''
  })

  const [alert, setAlert] = useState(false);
  const [loader, setLoader] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
    console.log(formData)
  }

  const login = async (e) => {
    e.preventDefault()
    setLoader(true)

    if (formData.name == '') {
      setAlertMessage('name is required.')
      setAlert(true)
      setLoader(false)
      return
    } else if (formData.password == '') {
      setAlertMessage('password is required.')
      setAlert(true)
      setLoader(false)
      return
    }

    try {
      const response = await validateUser(formData.name, formData.password)
      if (response.user) {
        navigate('/');
      } else {
        setAlertMessage(response.message);
        setAlert(true)
      }
    } catch (error) {
      showDevelopmentErrorMessages(error)
    } finally {
      setLoader(false)
    }
  }
  return (
    <section className="w-full h-screen bg-[url('../../images/banner-bg.jpg')] bg-cover bg-center bg-no-repeat flex justify-center items-center">
      <form
        onSubmit={login}
        className="border-3 border-orange-500 text-center bg-white p-4">
        <div className="logo mb-3 flex justify-center">
          <img src="../../public/images/partfinder.png" alt="partfinder logo" />
        </div>
        <h1 className="text-orange-500 text-2xl font-bold mb-4">
          Log in to your account
        </h1>
        {
          alert && (<div className="alert border border-red-500 bg-red-200 rounded-lg flex justify-center items-center gap-x-3 py-3 mb-3">
            <span>{alertMessage}</span>
          </div>)
        }

        <div className="input-wrapper relative w-full mb-3">
          <User className='absolute right-[7%] top-[50%] translate-y-[-50%]' color='#cccccc' size={20} />
          <input
            type="text"
            name='name'
            onChange={handleChange}
            placeholder='Username'
            className='w-full px-3 py-2 border-2 border-[#cccccc] rounded-full bg-[#f2f2f2]'
          />


        </div>
        <div className="input-wrapper relative w-full">
          <Eye className='absolute right-[7%] top-[50%] translate-y-[-50%]' color='#cccccc' size={20} />
          <input
            type="password"
            name='password'
            onChange={handleChange}
            placeholder='Password'
            className='w-full px-3 py-2 border-2 border-[#cccccc] rounded-full bg-[#f2f2f2]'
          />
        </div>
        <p className='text-end py-3'>Forget Password?</p>
        <FormButton className="text-lg font-medium rounded-full py-2 bg-orange-600 text-white text-center w-full cursor-pointer flex items-center justify-center gap-1">
          Sign In
          {
            loader && (
              <Spiral className="size-8" />
            )
          }
        </FormButton>
        <hr className='text-gray-300 mt-3' />
        <p className='mb-3 font-semibold text-orange-500'>Dont Have an account?</p>
        <Link className="text-lg font-medium block rounded-full py-2 bg-black text-white text-center w-full cursor-pointer">
          Create Account
        </Link>
      </form>
    </section>
  );
}

export default LoginPage;
