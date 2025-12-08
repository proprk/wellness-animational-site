const HeroVideoModel = ({isOpen, onClose}) => {

    return (
        <>
            <div onClick={onClose} className={`transition-all duration-700 ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"} w-full h-full flex justify-center items-center absolute top-0 left-0 bg-black/70 z-51`}>
                <div className="w-[80vw] h-[80vh] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-51 overflow-hidden rounded-2xl shadow-lg">
                    <video className="w-full h-full object-cover" src="/HeroModelVideo.mp4" autoPlay loop playsInline>
                    </video>
                    <p onClick={onClose} className="px-4 py-2 text-white cursor-pointer z-52 absolute top-4 right-6 text-2xl font-light hover:text-gray-400">x</p>
                </div>
            </div>
        </>
    )
}

export default HeroVideoModel;