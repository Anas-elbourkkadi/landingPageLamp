import { FaRegCopyright } from "react-icons/fa6";
import { MdDarkMode } from "react-icons/md";
import { IoIosSunny } from "react-icons/io";
import { HiOutlineLightBulb } from "react-icons/hi";
import { RiLightbulbLine } from "react-icons/ri";
import { useContext } from "react";
import { ChangeBgColor, ChangeLamp } from "../context/changeBg";

const Navbar = () => {
    const { theValue, setValue } = useContext(ChangeBgColor);
    const { theLamp, changImag } = useContext(ChangeLamp);
    const body = document.body;
    theValue
        ? body.style.backgroundColor = 'black'
        : body.style.backgroundColor = 'white'
    console.log(theValue)
    return (
        <div className={`px-80 space-y-5 capitalize ${theValue ? "bg-black" : "bg-white"}`}>
            <div className={`flex items-center gap-80   w-full py-5 fixed top-0 ${theValue ? "bg-black" : "bg-white"}`}>
                <div className="flex items-center space-x-1">
                    <h1 className={`text-2xl font-black ${!theValue ? "text-black" : "text-white"}`}>you love lamp</h1>
                    <FaRegCopyright />
                </div>
                <div className="flex space-x-5 text-gray-500">
                    <p className={`${theValue ? "hover:text-white" : "hover:text-black"} duration-500 cursor-pointer`}>follow</p>
                    <p className={`${theValue ? "hover:text-white" : "hover:text-black"} duration-500 cursor-pointer`}>course</p>
                </div>
            </div>
            <div className="pt-24" >
                <p className={theValue ? "text-white" : "text-black"}>lamps for all occasions and every day use.</p>
            </div>
            <div className={`border-b-2 ${theValue ? "border-white" : "border-black"} pb-3 w-[90%] flex justify-between items-center `}>
                <div onClick={() => changImag(!theLamp)} className="flex items-center justify-end space-x-2 cursor-pointer">
                    <RiLightbulbLine color={theValue ? "white" : "black"} />
                    <div className={`w-15 h-6 border ${theValue ? "border-white" : "border-black"} rounded-2xl flex items-center ${theLamp ? "justify-end" : "justify-start" }`}>
                        <div className={`w-[40%] ${theValue ? "bg-white" : "bg-black"} py-2 rounded-2xl`}></div>
                    </div>
                    <HiOutlineLightBulb color={theValue ? "white" : "black"} />

                </div>
                <div onClick={() => setValue(!theValue)} className="flex items-center justify-end space-x-2 cursor-pointer">
                    <MdDarkMode color={theValue ? "white" : "black"} />
                    <div className={`w-15 h-6 border ${theValue ? "border-white" : "border-black"} rounded-2xl flex items-center ${theValue ? "justify-start" : "justify-end"}`}>
                        <div className={`w-[40%] ${theValue ? "bg-white" : "bg-black"} py-2 rounded-2xl`}></div>
                    </div>
                    <IoIosSunny color={theValue ? "white" : "black"} />
                </div>

            </div>
        </div>
    )
}

export default Navbar;