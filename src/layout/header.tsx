import { nav } from "../configurations/nav.configuration"
import PlantLogo from "../assets/plantLogo.png"
import { IoSearchOutline } from "react-icons/io5";
import { RiShoppingBag4Line } from "react-icons/ri";
import { HiOutlineMenuAlt4 } from "react-icons/hi";

export const Header = () => {
    return <header className="text-[#FFFFFF]">
        <div className="grid grid-cols-3 gap-4 pt-[40px]">
            <div className="flex items-center ml-2">
                <img src={ PlantLogo } className="w-[45px] h-[45px]"/>
                <div className="text-3xl font-semibold ml-3">Planto.</div>
            </div>
        
            <nav className="space-x-[80px] text-lg justify-between ml-auto">
                    {
                        nav.map(navItem => <a key={navItem.id} href={navItem.to}>{navItem.name}</a>)
                    }
            </nav>
            <div className="flex items-center gap-[40px] text-2xl justify-between ml-auto">
                <IoSearchOutline />
                <RiShoppingBag4Line />
                <HiOutlineMenuAlt4 />
            </div>
        </div>
    </header>
}