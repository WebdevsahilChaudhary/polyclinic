import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

export default function GeneralCheckupsPage() {
  return (
    <div className="bg-background">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">General Checkups</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Regular general checkups are the cornerstone of a healthy life. They provide a comprehensive overview of your current health status, help in the early detection of potential health issues, and offer a perfect opportunity to discuss your health goals with Dr. Raja.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our approach to preventive care is proactive. We don't just treat illnesses; we partner with you to prevent them.
              </p>
              <Button asChild size="lg">
                <Link href="/appointments">Book Your Checkup</Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://picsum.photos/600/500"
                alt="Doctor with patient"
                width={600}
                height={500}
                className="w-full h-full object-cover"
                data-ai-hint="doctor patient"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What's Included in a Checkup?</h2>
            <p className="text-lg text-muted-foreground">
              Our comprehensive checkups are designed to give you a complete picture of your health.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Physical Examination</h3>
                <p className="text-muted-foreground">A thorough head-to-toe examination to assess your overall physical health.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Vitals Check</h3>
                <p className="text-muted-foreground">Monitoring key indicators like blood pressure, heart rate, and temperature.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Health History Review</h3>
                <p className="text-muted-foreground">A detailed discussion about your personal and family medical history.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Lifestyle Discussion</h3>
                <p className="text-muted-foreground">Guidance on diet, exercise, and other lifestyle factors affecting your health.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Screenings & Immunizations</h3>
                <p className="text-muted-foreground">Recommendations for age-appropriate screenings and updating your vaccinations.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Personalized Health Plan</h3>
                <p className="text-muted-foreground">Collaborative goal-setting to create a plan for your long-term well-being.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
