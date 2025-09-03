import Link from 'next/link';
import { Twitter, Facebook, Instagram } from 'lucide-react';
import Logo from './logo';
import { NAV_LINKS } from '@/lib/constants.tsx';

const Footer = () => {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-muted-foreground max-w-sm">
              Dhanwantri Polyclinic is dedicated to providing high-quality, compassionate healthcare to our community.
            </p>
            <div className="flex gap-4 mt-2">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                 <li>
                    <Link href="/appointments" className="text-muted-foreground hover:text-primary transition-colors">
                      Appointments
                    </Link>
                  </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
              <address className="not-italic text-muted-foreground space-y-2">
                <p>04, Keshav Apt Santosh Bhuvan, Valai Pada Road, near Kashi Vishwanath Dham, Valaipada, Manevale Pada, Nalasopara East, Nala Sopara, Maharashtra 401209</p>
                <p>
                  <a href="tel:07414944464" className="hover:text-primary transition-colors">
                    074149 44464
                  </a>
                </p>
                <p>
                  <a href="mailto:contact@dhanwantripolyclinic.com" className="hover:text-primary transition-colors">
                    contact@dhanwantripolyclinic.com
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dhanwantri Polyclinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
