import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GitBranchPlus, Users, Network } from 'lucide-react';

export default function SpecialistConsultationsPage() {
  return (
    <div className="bg-background">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Specialist Consultations</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Sometimes, your health requires a more focused approach. Dr. Raja collaborates with a trusted network of specialists to ensure you receive expert care for specific conditions. We manage the referral process to make it seamless for you.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                From cardiology to dermatology, we connect you with the right expert to address your unique health needs, ensuring continuity of care.
              </p>
              <Button asChild size="lg">
                <Link href="/appointments">Discuss a Referral</Link>
              </Button>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://picsum.photos/600/500"
                alt="Group of specialists"
                width={600}
                height={500}
                className="w-full h-full object-cover"
                data-ai-hint="medical team"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Collaborative Care Process</h2>
            <p className="text-lg text-muted-foreground">
              We streamline the process of getting specialized care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                 <Users className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">1. Initial Consultation</h3>
              <p className="text-muted-foreground">Your journey begins with a thorough evaluation with Dr. Raja to understand your health concerns.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                <GitBranchPlus className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">2. Seamless Referral</h3>
              <p className="text-muted-foreground">If specialized care is needed, we handle the referral to a trusted specialist from our network.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-primary text-primary-foreground rounded-full p-4">
                <Network className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-xl">3. Coordinated Care</h3>
              <p className="text-muted-foreground">We work closely with the specialist to co-manage your treatment plan and ensure holistic care.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
