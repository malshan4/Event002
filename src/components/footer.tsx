import Link from "next/link";
import { Button } from "./ui/button";

const footerLinks = [
    { title: "Company", links: ["About Us", "Careers", "Press"] },
    { title: "Support", links: ["Contact Us", "FAQ", "Help Center"] },
    { title: "Legal", links: ["Terms of Service", "Privacy Policy", "Cookie Policy"] },
]

const socialIcons = [
    // Using inline SVGs for social icons as lucide-react doesn't have brand icons.
    { name: "Facebook", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg> },
    { name: "Twitter", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4.6-2.8.6c0 0-4.2 4.1-8.2 4.1-4.2 0-8.2-3.3-8.2-3.3s.6-.2 1.4-.4c-1.4-.4-2.8-2.8-2.8-2.8s.8 1.4 2.8 1.4c-2.8 0-5.6-5.6-5.6-5.6s2.8.6 4.2.6c-1.4-1.4-2.8-4.2-2.8-4.2s4.2 4.2 8.2 4.2c.6 0 1.4-.2 1.4-.2s-.6-2.8.6-4.2c1.4-1.4 2.8 0 2.8 0s.6 1.4 2.8 1.4z"></path></svg> },
    { name: "Instagram", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg> },
]

export function Footer() {
    return (
        <footer className="border-t">
            <div className="container py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    <div className="col-span-2 lg:col-span-1">
                       <Link href="/" className="flex items-center space-x-2">
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                           <span className="font-bold text-lg">RentalSpot</span>
                       </Link>
                       <p className="mt-4 text-sm text-muted-foreground">Your destination for premium rentals.</p>
                    </div>

                    {footerLinks.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold">{section.title}</h3>
                            <ul className="mt-4 space-y-2">
                                {section.links.map((link) => (
                                    <li key={link}>
                                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} RentalSpot. All rights reserved.</p>
                    <div className="flex gap-2">
                        {socialIcons.map((social) => (
                            <Button key={social.name} variant="ghost" size="icon" aria-label={social.name}>
                                {social.icon}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
