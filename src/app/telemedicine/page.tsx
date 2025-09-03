import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Video, Calendar, Mail, Laptop } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TelemedicinePage() {
  return (
    <div className="bg-background">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Your Virtual Consultation</h1>
            <p className="text-lg text-muted-foreground">
              Connecting with Dr. Raja through a telemedicine visit is simple and secure. Follow these easy steps to prepare for your virtual appointment.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <ol className="space-y-8">
                  <li className="flex items-start gap-6">
                    <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">1</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><Calendar className="w-6 h-6" /> Book Your Appointment</h3>
                      <p className="text-muted-foreground">
                        Choose 'Telemedicine Visit' when booking your appointment online. You'll receive a confirmation for your scheduled time.
                      </p>
                      <Button variant="link" asChild className="px-0">
                        <Link href="/appointments">Book Now &rarr;</Link>
                      </Button>
                    </div>
                  </li>
                  <li className="flex items-start gap-6">
                    <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">2</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><Mail className="w-6 h-6" /> Check Your Email</h3>
                      <p className="text-muted-foreground">
                        Prior to your appointment, you will receive an email containing a secure link to your private virtual consultation room.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-6">
                    <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">3</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><Laptop className="w-6 h-6" /> Prepare Your Device</h3>
                      <p className="text-muted-foreground">
                        Find a quiet, private space. Ensure you have a stable internet connection and are using a device with a camera and microphone (like a smartphone, tablet, or computer).
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-6">
                    <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">4</div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><Video className="w-6 h-6" /> Join the Call</h3>
                      <p className="text-muted-foreground">
                        A few minutes before your scheduled time, click the link from your email to enter the virtual waiting room. Dr. Raja will begin the consultation shortly.
                      </p>
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
