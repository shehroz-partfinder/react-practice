<<<<<<< HEAD
import Faq from "./Faq";
import {  getFaqs } from '../api/Api';
import { useEffect, useState } from 'react';

const Faqs = () => {

    const [faqs, setFaqs] = useState('');
    const [openId, setOpenId] = useState(null)

    useEffect(() => {
        getFaqs()
        .then(response => setFaqs(response.data))
        .catch((error) => {console.log(error)})
    },  [])

    return (
        <>
            <section className='bg-[#eeeeee] px-20 py-10 text-center'>
                <h1 className='text-3xl font-semibold mb-8'>Frequently Asked Questions
                </h1>
                {
                    faqs && faqs.length > 0 ? (faqs.map(faq => (
                        <Faq 
                            key={faq.id} 
                            faq={faq} 
                            open={faq.id === openId}
                            onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
                        />
                    ))) : (
                        <p>No Faqs Found!</p>
                    )
                }
            </section>
        </>
    )
}

export default Faqs;
=======
import { ChevronDown } from "lucide-react";

const Faq = () => {
  return (
    <>
      <section>
        <h1>
          Frequently Asked Questions
        </h1>
        <div className="flex justify-between p-5 bg-white shadow-sm">
          <p>How Are You?</p>
          <ChevronDown />
        </div>
      </section>
    </>
  )
}

export default Faq;
>>>>>>> upstream/main
