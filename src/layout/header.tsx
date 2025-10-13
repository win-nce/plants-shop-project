import { nav } from "../configurations/nav.configuration"
import PlantLogo from "../assets/plantLogo.png"
import { IoSearchOutline } from "react-icons/io5";
import { RiShoppingBag4Line } from "react-icons/ri";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { Container } from "../widgets/container";

export const Header = () => {
    return <header className="text-white/80 py-[58px]">
        <Container>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <img src={PlantLogo} className="w-[50px] h-[50px] shadow-lg" />
                    <div className="text-4xl font-bold ml-3 font-i">Planto.</div>
                </div>

                <nav className="space-x-[70px] text-2xl">
                    {
                        nav.map(navItem => <a className="inline-block" key={navItem.id} href={navItem.to}>{navItem.name}</a>)
                    }
                </nav>
                <div className="flex items-center gap-[40px] text-3xl">
                    <IoSearchOutline />
                    <RiShoppingBag4Line />
                    <HiOutlineMenuAlt4 />
                </div>
            </div>
        </Container>
    </header>
}