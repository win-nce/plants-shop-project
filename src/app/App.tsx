import { Content } from "../components/contentBreathNatureal"
import { TrendyPlants } from "../components/trendyPlantsContent"
import { Header } from "../layout/header"

export const App = () => {
    return <div className="bg-[rgb(27,35,22)] min-h-screen pl-[57px] pr-[57px] ">
        <Header />
        <Content />
        <TrendyPlants />
    </div>
        
    
}


export default App
