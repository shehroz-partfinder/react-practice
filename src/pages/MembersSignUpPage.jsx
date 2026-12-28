import logo from '../../public/images/pf-pakistan-logo.webp';
import { Check } from 'lucide-react';
import FormButton from '../components/FormButton';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { cities as getCities } from '../api/Api';
import { register } from '../api/auth';
import Spiral from "@/components/spiral";


const MembersSignUpPage = () => {
  let navigate = useNavigate();
  console.log("navigate is: " + navigate)
  const [formData, setFormData] = useState({
    name: '',
    business_name: '',
    location: '',
    whattsapp: '',
    parts_condition: '',
  })

  const [errors, setErrors] = useState('')
  const [loader, setLoader] = useState(false);
  const [cities, setCities] = useState([])

  useEffect(() => {
    getCities()
      .then(response => {
        setCities(response.data)
        console.log("cities:" + cities)
      })
      .catch(error => {
        console.log(error);
      })
  }, [])

  function validateForm(formData) {
    if (formData.name === '') {
      setErrors("Name is missing")
      return false
    } if (formData.business_name === '') {
      setErrors("Business Name is missing")
      return false
    } if (formData.location === '') {
      setErrors("Location is missing")
      return false
    }
    if (formData.whattsapp === '') {
      setErrors("whatsapp number is missing")
      return false
    } if (formData.parts_condition === '') {
      setErrors("Part Condition is Missing")
      return false
    }
    setErrors('')
    return true
  }
  const handleForm = (e) => {
    e.preventDefault()
    setLoader(true)

    if (!validateForm(formData)) {
      setLoader(false)
      return
    }

    console.log('here')
    setErrors('')
    register(formData)
      .then(response => {
        console.log("respinse data is: " + response.data)
        if (response.data)
          setFormData({
            name: '',
            business_name: '',
            location: '',
            whattsapp: '',
            parts_condition: '',
          });
        navigate('/login')
      })
      .catch(error => {
        console.log(error);
        setErrors('Something Went Wrong')
      }).finally(() => {
        setLoader(false)
      })
  }

  const handleChange = (e) => {
    console.log(formData)
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <section className="px-20 py-5">
        <div className="container bg-[#f8f9fa] flex">
          <div className="content w-1/2 px-10 pt-10">
            <div className="logo mb-10">
              <img src={logo} alt="partfinder-logo" />
            </div>
            <h1 className='text-2xl mb-5 font-medium'>Are you ready to be Part of the Largest Network for Finding Spare Parts in Pakistan
            </h1>
            <p className='mb-10 text-2xl font-bold text-orange-500'>Join Us to Show Yourself to thousands of car owners & Garages looking for car parts in Pakistan
            </p>
            <ul>
              <li className='flex gap-2'>
                <Check color='green' />
                <span> As Simple As Using WhatsApp</span>
              </li>
              <li className='flex gap-2'>
                <Check color='green' />
                <span> As Simple As Using WhatsApp</span>
              </li>
              <li className='flex gap-2'>
                <Check color='green' />
                <span> As Simple As Using WhatsApp</span>
              </li>
              <li className='flex gap-2'>
                <Check color='green' />
                <span> As Simple As Using WhatsApp</span>
              </li>
            </ul>
          </div>
          <form
            onSubmit={handleForm}
            className='w-1/2 pl-3 pt-3 mb-15'>
            <div className="max-w-[80%]">
              <h1 className='font-bold text-2xl mb-5'>Join Partfinder PK Today -
                Boost Your Sales Now!</h1>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="name" className='text-gray-500 mb-2 font-semibold'>Your Name</label>
                <input id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='rounded-full bg-white border border-gray-200 p-1 pl-3' type="text" placeholder='Enter Your Name' />
              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="business_name" className='text-gray-500 mb-2 font-semibold'>Business Name</label>
                <input id='business_name' className='rounded-full bg-white border border-gray-200 p-1 pl-3'
                  type="text"
                  value={formData.business_name}
                  onChange={handleChange}
                  name='business_name'
                  placeholder='Enter Business Name' />
              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="business_location" className='text-gray-500 mb-2 font-semibold'>Business Location</label>
                <select name="location"
                  value={formData.location}
                  onChange={handleChange}
                  id="business_location" defaultValue="" className='rounded-full bg-white border border-gray-200 p-1 pl-3'>
                  <option value="" disabled>Select Business Location</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.name}>{city.name}</option>
                  ))}
                </select>

              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="parts_condition" className='text-gray-500 mb-2 font-semibold'>Parts Condition You Offer</label>
                <select name="parts_condition"
                  value={formData.parts_condition}
                  onChange={handleChange}
                  id="parts_condition" className='rounded-full bg-white border border-gray-200 p-1 pl-3'>
                  <option value="" disabled>
                    Select Part Condition
                  </option>
                  <option value="used parts">Used Parts</option>
                  <option value="new parts">New Parts</option>
                  <option value="both">Both</option>
                </select>
              </div>
              <div className="input-wrapper flex flex-col mb-4">
                <label htmlFor="whattsapp" className='text-gray-500 mb-2 font-semibold'>WhatsApp</label>
                <input id='whattsapp'
                  value={formData.whattsapp}
                  onChange={handleChange}
                  className='rounded-full bg-white border border-gray-200 p-1 pl-3' type="tel" name='whattsapp' placeholder='+92 23232233' />
              </div>
              {
                errors && (
                  <div className="alert mb-2 bg-red-200  p-2 text-red-600 rounded-sm">
                    {errors}
                  </div>
                )
              }

              <FormButton className="text-lg mb-2 font-medium rounded-full py-2 bg-orange-600 text-white text-center w-full cursor-pointer flex items-center justify-center gap-1" >
                Sign Up
                {
                  loader && (
                    <Spiral className="size-8" />
                  )
                }
              </FormButton>
              <p className='text-center'>Already have an account? <span className='text-blue-500'>
                <Link to="/login">
                  Login Here!
                </Link>
              </span></p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default MembersSignUpPage;