import { Content } from "../components/contentBreathNatureal"
import { TrendyPlants } from "../components/trendyPlantsContent"
import { Footer } from "../layout/footer"
import { Header } from "../layout/header"

export const App = () => {
    return <div className="bg-[rgb(27,35,22)] min-h-screen flex flex-col justify-between">
        <Header />
        <Content />
        <TrendyPlants />
        <Footer />
    </div>
            
    
}


export default App
