import Image from 'next/image';
import Link from 'next/link';
import { HeartPulse, Stethoscope, Video, Quote, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SERVICES, TESTIMONIALS } from '@/lib/constants.tsx';
import ChatWidget from '@/components/chat-widget';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tighter mb-4">
              Your Trusted Partner in Health
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8">
              Providing compassionate and comprehensive care for our community. Schedule your appointment online today.
            </p>
            <Button asChild size="lg">
              <Link href="/appointments">Book an Appointment</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://picsum.photos/600/600"
                alt="Dr. Gupta Raja"
                width={600}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint="doctor portrait"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Meet Dr. Gupta Raja</h2>
              <p className="text-muted-foreground mb-6 text-lg">
                With over 15 years of experience in family medicine, Dr. Raja is dedicated to providing personalized care that focuses on your long-term health and well-being. She believes in building strong patient-doctor relationships based on trust and open communication. Her compassionate approach and commitment to excellence make her a trusted healthcare provider in the community.
              </p>
              <Button variant="secondary" asChild>
                <Link href="/faq">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">
              We offer a wide range of services to meet your healthcare needs, from routine check-ups to specialized care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <Card key={service.title} className="flex flex-col text-center items-center hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary text-primary-foreground rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground mb-6">{service.summary}</p>
                  <Button variant="link" asChild>
                    <Link href={service.href}>Learn More &rarr;</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="ask-raja" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Ask Dr. Raja</h2>
                <p className="text-muted-foreground text-lg">
                Have a question? Our AI assistant can help you with information about our services, insurance, and more.
                </p>
            </div>
            <div className="max-w-2xl mx-auto">
                <ChatWidget isPageSection={true} />
            </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Patients Say</h2>
            <p className="text-muted-foreground text-lg">
              We are proud to have earned the trust of our community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <Card key={index} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                </CardContent>
                <div className="p-6 pt-0 flex items-center gap-4">
                   <Avatar>
                    <AvatarImage src={`https://picsum.photos/id/${100 + index}/40/40`} alt={testimonial.name} data-ai-hint="person portrait"/>
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
