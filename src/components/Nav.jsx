import {useState} from 'react';
import { VscMenu } from "react-icons/vsc";

import MegaMenu from './MegaMenu';


const menuItems = [
  { label: "Destinations", href: "/destinations" },
  { label: "Wellness", href: "/wellness" },
  { label: "Innovation", href: "/innovation" },
  { label: "Nature", href: "/nature" },
  { label: "Community", href: "/community" },
  { label: "The Story", href: "/the-story" },
];


const Nav = () => {

    const [isMegaMenuOpen, setMegaMenuOpen] = useState(false);


    return (
        <section className="p-8 z-50 absolute top-0 left-0 w-full">
            <nav className="flex justify-between items-center p-4 bg-transparent h-12">
                <div>
                    <a href="/">
                        <svg width="216" height="17" viewBox="0 0 216 17" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-4b0b4b3f=""><path d="M214.962 2.84549L213.753 3.74535C213.308 2.98331 212.699 2.39151 211.926 1.96996C211.168 1.5484 210.321 1.33763 209.383 1.33763C208.132 1.33763 207.144 1.56462 206.42 2.0186C205.696 2.47258 205.334 3.13734 205.334 4.01288C205.334 4.67763 205.605 5.23701 206.148 5.69099C206.626 6.08011 207.268 6.40439 208.074 6.66381C208.189 6.69623 208.527 6.80973 209.086 7.00429C209.662 7.18264 210.049 7.30424 210.247 7.3691C210.757 7.57988 211.177 7.75012 211.506 7.87983C212.312 8.2041 212.995 8.54459 213.555 8.90129C214.131 9.2742 214.567 9.73629 214.864 10.2876C215.176 10.8712 215.333 11.5441 215.333 12.3062C215.333 13.7654 214.773 14.9165 213.654 15.7597C212.535 16.5866 211.02 17 209.111 17C207.975 17 206.906 16.7973 205.902 16.392C204.7 15.9056 203.828 15.2084 203.285 14.3004C202.939 13.7654 202.708 13.1736 202.593 12.525L204.001 11.917C204.675 14.3653 206.42 15.5894 209.235 15.5894C210.123 15.5894 210.93 15.4435 211.654 15.1516C212.477 14.8436 213.037 14.341 213.333 13.6438C213.497 13.3033 213.58 12.8736 213.58 12.3548C213.58 11.8846 213.456 11.3739 213.209 10.8226C213.111 10.6443 212.921 10.4578 212.642 10.2632C212.329 10.0687 212.115 9.92275 212 9.82546C211.819 9.71197 211.168 9.43634 210.049 8.99857C209.835 8.93371 209.416 8.78779 208.79 8.5608C208.675 8.54459 208.593 8.52027 208.543 8.48784C207.852 8.24464 207.334 8.05818 206.988 7.92847C206.659 7.79876 206.247 7.6123 205.753 7.3691C205.276 7.1259 204.914 6.8989 204.667 6.68813C204.437 6.46114 204.214 6.1774 204.001 5.83691C203.803 5.49642 203.671 5.1154 203.606 4.69385C203.589 4.58035 203.581 4.3939 203.581 4.13448C203.581 2.75632 204.157 1.71054 205.309 0.997139C206.379 0.33238 207.663 0 209.16 0C211.827 0 213.761 0.948498 214.962 2.84549Z" fill="currentColor"></path><path d="M187.932 16.735H186.278V0.221436H187.932V16.735Z" fill="currentColor"></path><path d="M159.354 1.74759V0.218506H171.97V1.74759L166.538 1.48317V16.7321L164.786 16.7351V1.48317L159.354 1.74759Z" fill="currentColor"></path><path d="M131.495 16.735V0.221436H133.372L143.716 14.23V9.8037V0.221436H145.198V16.735H143.667L133.026 2.19139V6.86092V16.735H131.495Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M104.927 1.26466V0H117.543V1.52908L104.927 1.26466ZM104.927 15.4645V16.7292H117.543V15.2001L104.927 15.4645ZM104.927 9.12827V7.86534L110.359 7.8636H111.099H112.112L117.543 7.86534V9.12827H104.927Z" fill="currentColor"></path><path d="M74.8855 16.7327V0.243408H77.305L82.6624 12.1604L88.168 0.243408H90.3406V16.7327H88.8346V2.33497L83.3784 13.9115H81.8477L76.4903 2.28633V16.7327H74.8855Z" fill="currentColor"></path><path d="M60.4869 16.735H49.377V0.221436H60.4869V1.86452L51.0805 1.4861V7.27437H59.717V8.58767H51.0805V15.4704L60.4869 15.0888V16.735Z" fill="currentColor"></path><path d="M35.6816 16.735H25.4358V0.221436H27.1393V15.4704H35.6816V16.735Z" fill="currentColor"></path><path d="M11.1099 16.735H0V0.221436H11.1099V1.86452L1.70352 1.4861V7.27437H10.34V8.58767H1.70352V15.4704L11.1099 15.0888V16.735Z" fill="currentColor"></path></svg>
                    </a>
                    
                </div>
                <div>
                    <ul className="flex gap-6">
                        {menuItems.map((item) => (
                            <li key={item.href} className="group relative cursor-pointer">
                            <a href={item.href} className="text-sm font-light">
                                {item.label}
                            </a>

                            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#fff] transition-all duration-500 group-hover:w-full"></span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex justify-center items-center gap-10 relative">
                    <button className="btn-pipeline absolute top-0 right-18 flex justify-center items-center px-6 py-2 gap-2 text-sm font-light">
                        <span className="btn-pipeline-inner"></span>
                        <span className="relative z-10">Join Us</span>
                        <span>
                            <svg class="icon" width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-09dbdc33="">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99777 7.10952C9.99777 7.37403 9.77842 7.59338 9.51391 7.59338C9.2494 7.59338 9.03005 7.37403 9.03005 7.10952V1.65226L0.824169 9.85814C0.727397 9.95491 0.60482 10.0001 0.482243 10.0001C0.359664 10.0001 0.237087 9.95491 0.140315 9.85814C-0.0467777 9.67104 -0.0467777 9.36137 0.140315 9.17428L8.34687 0.967721H2.88825C2.62374 0.967721 2.40439 0.748371 2.40439 0.48386C2.40439 0.21935 2.62374 0 2.88825 0H9.51391C9.58874 0 9.65995 0.0175542 9.72361 0.048719C9.77174 0.0715417 9.81672 0.102708 9.85623 0.142219C9.90282 0.188807 9.93781 0.242996 9.96119 0.301C9.98474 0.357588 9.99777 0.419383 9.99777 0.48386V7.10952Z" fill="currentColor" data-v-09dbdc33="">
                                </path>
                            </svg>
                        </span>
                    </button>

                    <div onClick={()=> setMegaMenuOpen(!isMegaMenuOpen)} className='absolute top-0 right-0 text-4xl font-extralight cursor-pointer hover:text-gray-400 hover:font-bold z-50' aria-label="Toggle menu"> 

                         <VscMenu />

                    </div>
                </div>
            </nav>

            {isMegaMenuOpen && <MegaMenu onClose={() =>setMegaMenuOpen(false)}/>}
        </section>
    )
}

export default Nav;