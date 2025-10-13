import { IoPlayCircleOutline } from "react-icons/io5";
import { RiStarSFill } from "react-icons/ri";
import { TiStarHalf } from "react-icons/ti";
import CommentWoman from "../assets/commentWoman.jpg"
import FlowerFirst from "../assets/firstFlower.png"
import { Container } from "../widgets/container";

export const Content = () => {
    return <>
        <div className="text-white/80">
            <Container>
                <div className="flex gap-10 justify-between items-center">
                    <div className="w-[892px]">
                        <div className="pt-[171px] pb-[246px]">
                            <h1 className="text-9xl font-semibold">
                                Breath Natureal
                            </h1>
                            <p className="text-2xl pt-[20px]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor<br />
                                incididunt ut labore et dolore magna aliqua.
                            </p>
                            <div className="flex gap-[35px] pt-[20px]">
                                <button className="text-2xl border-2 border-white/80 rounded-xl px-13">
                                    Explore
                                </button>

                                <div className="flex gap-2 items-center">
                                    <IoPlayCircleOutline className="w-[70px] h-[65px]" />
                                    <p className="text-xl">Live Demo...</p>
                                </div>
                            </div>
                        </div>

                        <div className="border-2 border-white/20 rounded-4xl bg-white/10 w-[340px] py-[30px] px-[40px]">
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
                    </div>

                    <div className="shadow-lg border-2 border-white/20 rounded-4xl bg-white/10 w-[510px] h-[620px] px-[27px]">
                        <div className="-mt-[130px]">
                            <img className="w-[459px] h-[459px]" src={FlowerFirst} />
                        </div>

                        <div className="pt-[50px] pl-[30px]">
                            <p className="text-2xl">Trendy House Plant</p>
                            <h4 className="text-4xl py-[14px]">Calathea Plant</h4>
                            <button className="text-2xl border-2 border-white/80 mt-[8px] py-2.5 px-10 rounded-xl">
                                Buy Now
                            </button>
                        </div>

                    </div>
                </div>
                {/*  */}
            </Container>

        </div>
    </>
}