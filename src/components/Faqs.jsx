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