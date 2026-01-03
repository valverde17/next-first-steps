import type { Metadata } from "next";

export const metadata: Metadata = {
 title: 'About Page '  + new Date().toString(),
 description: 'SEO description',
 keywords: ['About Page', 'Ariels Page', 'information'],
};

export default function About() {
    return (
        <span className="text-5xl">About Page</span>
    )
}