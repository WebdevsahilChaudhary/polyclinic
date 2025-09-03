import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Video, ShieldCheck, Clock } from 'lucide-react';

export default function TelemedicineServicesPage() {
  return (
    <div className="bg-background">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Telemedicine Services</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Experience quality healthcare from the comfort and convenience of your home. Our secure, HIPAA-compliant telemedicine platform allows you to have a virtual consultation with Dr. Raja without the need to travel.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Perfect for follow-up appointments, managing chronic conditions, or when you're unable to visit the clinic in person.
              </p>
              <Button asChild size="lg">
                <Link href="/appointments">Book a Virtual Visit</Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://picsum.photos/600/500"
                alt="Person on a video call with a doctor"
                width={600}
                height={500}
                className="w-full h-full object-cover"
                data-ai-hint="telemedicine call"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Benefits of Telemedicine</h2>
            <p className="text-lg text-muted-foreground">
              Access to healthcare has never been easier.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                 <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">Convenience & Time-Saving</h3>
              <p className="text-muted-foreground">No travel time, no waiting rooms. Get the care you need, where you are.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">Continuity of Care</h3>
              <p className="text-muted-foreground">Easily manage follow-ups and chronic conditions with regular virtual check-ins.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">Secure & Private</h3>
              <p className="text-muted-foreground">Our platform is fully encrypted and HIPAA-compliant, ensuring your privacy.</p>
            </div>
          </div>
            <div className="text-center mt-12">
                <Button variant="outline" asChild>
                    <Link href="/telemedicine">How to Join a Call</Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
