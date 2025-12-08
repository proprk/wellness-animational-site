import { TbMenu3 } from "react-icons/tb";     
import { MdArrowOutward } from "react-icons/md";


const Wellness = () => {
    return (
        <section className="section-one">
            <div className="grid grid-cols-2 justify-between items-center pb-20 pt-50">

                <div className="">
                    <img className="h-auto" src="/homepagee-1jpg.jpeg" alt="" />
                </div>
            
                <div className="flex flex-col justify-start items-start gap-4 w-3/5 mx-auto ">
                    <div className="flex gap-4">
                        <TbMenu3 className="text-2xl"/>
                        <p className="text-[20px] text-[#d1ccbf] font-light leading-7 max-w-[400px]">
                            Introduction
                        </p>
                    </div>

                    <div className="flex flex-col text-4xl font-light text-[#ced1bf] gap-12">
                        <div className=" flex flex-col text-justify">
                            <p><span className="text-[#ca7d57]"> Personalized</span> wellness </p>
                            <p>innovation, and nature</p>
                            <p>meet in synergy</p>
                        </div>
                        <div className="text-lg font-light">
                            <p>
                                    At ELEMENTIS, we use the Integrative<br/>
                                Wellness approach, that considers<br/>
                                psychological, physical, and nutritional<br/>
                                aspects of your life to improve overall<br/>
                                well-being and balance.
                            </p>
                        </div>
                        <div className="flex justify-between text-lg font-light">
                            <a href="/">Discover ELEMENTIS</a>
                            <MdArrowOutward />
                        </div>
                        <hr className="mt-[-40px]"/>
                    </div>

                </div>

                

            </div>
            
            
        </section>
    )
}

export default Wellness;