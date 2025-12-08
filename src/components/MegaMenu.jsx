import { FiInstagram } from "react-icons/fi";
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";


const menuItems = [
{ label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Wellness", href: "/wellness" },
  { label: "Innovation", href: "/innovation" },
  { label: "Nature", href: "/nature" },
  { label: "Community", href: "/community" },
  { label: "The Story", href: "/the-story" },
  { label: "New Developments", href: "/developments" },
  { label: "Press Room", href: "/press" },
  { label: "Careers", href: "/career" },
];

const socialItems = [
    {icon: <FiInstagram/> , href:"/www.instagram.com/bayardvacations"},
    {icon: <FaFacebook/> , href:"/www.facebook.com/bayardvacation/"},
    {icon: <FaWhatsapp/> , href:"/+916363198911"},
    {icon: <FaTiktok/> , href:"/www.instagram.com/bayardvacations"},
    {icon: <FaYoutube/> , href:"/www.youtube.com/@bayardvacations"},

]

const MegaMenu = ({onClose}) => {

    return (
        <section className="flex bg-[#ced1bf] w-full fixed inset-0 min-h-screen z-50">

            <div className="w-2/5 min-h-screen">
                <img src="/homejpg.jpeg" alt="" />
            </div>
            <div className="w-3/5 flex flex-col gap-10 p-4 justify-center items-start px-50 relative">
                <div onClick={() => onClose()} className="absolute top-10 right-12 text-4xl text-black font-extralight cursor-pointer hover:text-gray-400 hover:font-bold">
                    <IoMdClose/>
                </div>
                <div>
                    <p className="text-gray-600 font-light text-m ">Discover Pages</p>
                </div>
                <div className="flex w-full ">
                    <ul className="grid grid-cols-2 gap-2 text-black font-light text-2xl">
                         {menuItems.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} className="">{item.label}</a>
                            </li>
                         ))}
                    </ul>
                   
                </div>
                <div className="flex flex-col gap-2">
                    <p className="font-light text-m text-gray-600">Contact Us</p>
                    <p className="text-black font-light text-m">info@ELEMENTIS.co   |   +62 823 4078 1817</p>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="font-light text-m text-gray-600">Stay Connected</p>
                    <ul className="flex gap-4 justify-start text-black font-light text-2xl">
                        {socialItems.map((iconItem, index) =>(
                            <li className="" key={index}>
                                <a href={iconItem.href} className="">{iconItem.icon}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-2">
                    <a href="#"className="font-light text-m text-gray-600">Policies and Terms</a>
                </div>

            </div>

        </section>
    )
}

export default MegaMenu;