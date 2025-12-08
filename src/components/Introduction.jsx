import { TbMenu3 } from "react-icons/tb";                

const SectionOne = () => {
    return (
        <section className="section-one">
            <div className="flex justify-between items-start px-15 pb-20 pt-50">
            
                <div className="flex items-center gap-4 ">
                    <TbMenu3 className="text-2xl"/>
                    <p className="text-[20px] text-[#d1ccbf] font-light leading-7 max-w-[400px]">
                        Introduction
                    </p>
                </div>

                <div className="">
                    <img className="max-w-[800px] h-auto" src="/wellnessjpg.jpeg" alt="" />
                </div>
            </div>
            <div className="flex flex-col justify-center items-center px-5 pb-20 pt-20 text-4xl font-light text-[#ced1bf]">
                <div className=" flex flex-col text-justify">
                    <p className="px-20">Welcome to a world of <span className="text-[#ca7d57]">luxury and</span> </p>
                    <p><span className="text-[#ca7d57]">well-being</span> with ELEMENTIS, where you </p>
                    <p>will discover exquisite luxury health and</p>
                    <p>wellness resorts and residences nestled</p>
                    <p>in the most breathtaking destinations</p>
                    <p>on the globe.</p>
                </div>
            </div>
            
        </section>
    )
}

export default SectionOne;