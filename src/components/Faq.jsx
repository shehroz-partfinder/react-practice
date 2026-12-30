
import { ChevronDown } from "lucide-react";
const Faq = ({faq, open, onToggle}) => {

    return (
        <>
            <div className=" bg-white shadow-xs mb-5 cursor-pointer">
                <div onClick={onToggle} className="flex justify-between items-center p-5 border border-gray-300">
                    <p className="text-lg font-semibold">{faq.q}</p>
                    <ChevronDown className={open ? "rotate-180" : ''} />
                </div>
                {
                    open && (
                    <div className="text-gray-500 p-5 text-start border border-gray-300 ">
                        {faq.ans}
                    </div>
                    )
                }
            </div>
        </>
    )
}

export default Faq;