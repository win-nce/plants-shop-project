import PlantLogo from "../assets/plantLogo.png"
import { Container } from "../widgets/container";

export const Footer = () => {
    return <header className="text-white/80">
        <Container>
            <div className="grid grid-cols-3 pt-[57px]">
                <div>
                    <div className="flex items-center">
                        <img src={PlantLogo} className="w-[94px] h-[94px] shadow-lg" />
                        <div className="text-6xl font-bold ml-3 font-i">Planto.</div>
                    </div>
                    <p className="w-[580px]">Lorem ipsum dolor sit amet, consectetur 
                        adipiscing elit, sed do eiusmod tempor 
                        incididunt ut labore et dolore magna aliqua.</p>
                    <div className="grid grid-cols-3">
                        <p>FB</p>
                        <p>TW</p>
                        <p>LI</p>
                    </div>
                </div>
                
                <div>

                </div>
            </div>
        </Container>
    </header>
}