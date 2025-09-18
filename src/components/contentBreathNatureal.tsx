import { IoPlayCircleOutline } from "react-icons/io5";
import { RiStarSFill } from "react-icons/ri";
import { TiStarHalf } from "react-icons/ti";
import CommentWoman from "../assets/commentWoman.jpg"
import FlowerFirst from "../assets/firstFlower.png"

export const Content = () => {
    return <>
        <div className="text-white/80">
            <div className="pt-[171px] pb-[246px]">
                <h1 className="text-8xl font-semibold">
                    Breath Natureal
                </h1>
                <p className="text-xl pt-[20px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor<br />
                    incididunt ut labore et dolore magna aliqua.
                </p>
                <div className="flex gap-[35px] pt-[20px]">
                    <button className="text-xl border border-white/80 rounded-lg py-2.5 px-10">
                        Explore
                    </button>

                    <div className="flex gap-2 items-center">
                        <IoPlayCircleOutline className="w-[60px] h-[60px]" />
                        <p>Live Demo...</p>
                    </div>
                </div>
            </div>

            <div className="border border-white/20 rounded-4xl bg-white/10 w-[340px] py-[30px] px-[40px]">
                <div className="flex items-center gap-7">
                    <img src={CommentWoman} className="w-[64px] h-[66px] rounded-full" />
                    <div>
                        <p className="pl-0.5">Alena Patel</p>
                        <div className="flex items-center gap-1.5 text-yellow-300">
                            <RiStarSFill />
                            <RiStarSFill />
                            <RiStarSFill />
                            <RiStarSFill />
                            <TiStarHalf />
                        </div>
                    </div>
                </div>

                <p className="text-sm pt-[6px]">Lorem ipsum dolor sit amet, consectetur<br />
                    adipiscing elit, sed do eiusmod tempor<br />
                    incididunt...</p>
            </div>
            <div className="border border-white/20 rounded-4xl bg-white/10 w-[500px] px-[27px]">
                <img className="w-[459px] h-[459px]" src={ FlowerFirst } />
                <p className="text-sm pt-[6px]">Trendy House Plant</p>
                <h4 className="text-xl py-[6px]">Calathea Plant</h4>
                <button className="text-xl border border-white/80 py-2.5 px-8 rounded-lg">
                    Buy Now
                </button>
            </div>
        </div>
    </>
}