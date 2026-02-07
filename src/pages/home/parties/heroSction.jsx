import Img1 from "../../../assets/images/lamp-couch-dark-off_1.webp";
import CardsData from "../../../constent/data.json";
import { useContext } from "react";
import { ChangeBgColor, ChangeLamp } from "../../../context/changeBg";


const CardsImages = () => {
    const { theValue, setValue } = useContext(ChangeBgColor);
    const { theLamp, changImag } = useContext(ChangeLamp)
    return (
        <div className="px-70 mt-8">
            <div className="grid grid-cols-2">

                {
                    CardsData.map((e, i) =>

                        <div key={i} className="w-fit ms-10 ">
                            <img className="w-[85%] h-100" src={theValue
                                ? (theLamp) ? e.image2 : e.image1
                                : (theLamp) ? e.image4 : e.image3} alt="lamp" loading="lazy" />
                            <div>
                                <p className={`font-black ${theValue ? "text-white" : "text-bleck"}`}>{e.description}</p>
                                <p className="text-gray-600">{e.price}</p>
                            </div>
                        </div>

                    )
                }
            </div>
        </div>
    )
}
export default CardsImages;