import type { ReactNode } from "react"

export const Container = ({children}:Props) => {
    return <div className="w-full max-w-[1615px] px-4 mx-auto">
        {children}
    </div>
}

interface Props {
    children: ReactNode
}
