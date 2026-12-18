import logo from '../../public/images/pf-pakistan-logo.webp';
import { Check } from 'lucide-react';
import FormButton from '../components/FormButton';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { cities as getCities } from '../api/Api';

const MembersSignUpPage = () => {
  const [name, setName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [location, setLocation] = useState('')
  const [partConditions, setPartConditions] = useState('')
  const [whatsApp, setWhatsApp] = useState('')
  const [cities, setCities] = useState([])

  const handleForm = (e) => {
    e.preventDefault();
    console.log('here');
  }

  useEffect(() => {
    getCities()
      .then(response => {
        console.log(response.data);
        setCities(response.data)
        console.log("cities:" + cities)
      })
      .catch(error => {
        console.log(error);
      })
  }, [])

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
                <input id='name' className='rounded-full bg-white border border-gray-200 p-1 pl-3' type="text" name='name' placeholder='Enter Your Name' />
              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="business_name" className='text-gray-500 mb-2 font-semibold'>Business Name</label>
                <input id='business_name' className='rounded-full bg-white border border-gray-200 p-1 pl-3'
                  type="text"
                  name='business_name'
                  placeholder='Enter Business Name' />
              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="business_location" className='text-gray-500 mb-2 font-semibold'>Business Location</label>
                <select name="business_location" id="business_location" defaultValue="" className='rounded-full bg-white border border-gray-200 p-1 pl-3'>
                  <option value="" disabled>Select Business Location</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.name}>{city.name}</option>
                  ))}
                </select>
              </div>
              <div className="input-wrapper flex flex-col mb-2">
                <label htmlFor="parts_condition" className='text-gray-500 mb-2 font-semibold'>Parts Condition You Offer</label>
                <select name="parts_condition" id="parts_condition" className='rounded-full bg-white border border-gray-200 p-1 pl-3'>
                  <option value="" disabled>
                    Select Part Condition
                  </option>
                  <option value="used parts">Used Parts</option>
                  <option value="new parts">New Parts</option>
                  <option value="both">Both</option>
                </select>

              </div>
              <div className="input-wrapper flex flex-col mb-4">
                <label htmlFor="whatsapp" className='text-gray-500 mb-2 font-semibold'>WhatsApp</label>
                <input id='whatsapp' className='rounded-full bg-white border border-gray-200 p-1 pl-3' type="tel" name='whatsapp' placeholder='+92 23232233' />
              </div>
              <FormButton className="text-lg mb-2 font-medium rounded-full py-2 bg-orange-600 text-white text-center w-full cursor-pointer flex items-center justify-center gap-1" >
                Sign Up
              </FormButton>
              <p>Already have an account? <span className='text-blue-500'>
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