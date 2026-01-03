import type { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Pricing title', 
    description: 'SEO PRICING description'
}

export default function Pricing() {
    return(
        <>
            <span className="text-5xl">Pricing Page</span>
        </>
    )
}