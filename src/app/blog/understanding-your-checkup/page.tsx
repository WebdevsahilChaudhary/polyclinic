import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BLOG_POSTS } from '@/lib/constants.tsx';

const post = BLOG_POSTS.find(p => p.slug === 'understanding-your-checkup');

export default function BlogPostPage() {
    if (!post) return null;

  return (
    <article className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{post.title}</h1>
          <div className="flex justify-center items-center gap-4 text-muted-foreground">
             <Avatar className="h-10 w-10">
                <AvatarImage src={post.authorImageUrl} alt={post.author} data-ai-hint="doctor portrait" />
                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-foreground">{post.author}</p>
                <time dateTime={post.date}>{post.date}</time>
            </div>
          </div>
        </header>

        <div className="prose prose-lg max-w-none mx-auto text-foreground prose-h2:text-foreground prose-h3:text-foreground prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80">
          <div className="aspect-video overflow-hidden rounded-lg shadow-lg mb-12">
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-full object-cover"
              data-ai-hint="stethoscope medical"
            />
          </div>

          <p>{post.summary} It's a key part of staying healthy, but many people are unsure what to expect or how to prepare. This guide will walk you through the process, so you can get the most out of your next visit.</p>
          
          <h3>Why Are Annual Checkups Important?</h3>
          <p>Think of your annual checkup as a proactive step for your health. It's a chance for your doctor to catch potential problems early, before they become serious. It's also an opportunity to discuss your health goals, update vaccinations, and review your medications.</p>
          
          <h3>What Happens During a Checkup?</h3>
          <p>While each checkup is tailored to you, it typically includes:</p>
          <ul>
            <li><strong>Health History:</strong> Your doctor will ask about your lifestyle, family medical history, and any new symptoms or concerns.</li>
            <li><strong>Vitals Check:</strong> This includes checking your blood pressure, heart rate, respiration rate, and temperature.</li>
            <li><strong>Physical Exam:</strong> A head-to-toe examination where your doctor assesses your body's systems.</li>
            <li><strong>Screenings:</strong> Based on your age, risk factors, and gender, your doctor may recommend screenings for conditions like high cholesterol, diabetes, or certain cancers.</li>
          </ul>

          <h3>How to Prepare for Your Visit</h3>
          <p>To make your appointment as effective as possible, consider the following:</p>
          <ul>
            <li><strong>Write down your questions:</strong> Don't be shy! This is your time to ask about anything health-related.</li>
            <li><strong>List your medications:</strong> Include all prescription drugs, over-the-counter medicines, vitamins, and supplements.</li>
            <li><strong>Know your family history:</strong> Be aware of any major health issues in your immediate family.</li>
          </ul>
          
          <p>An annual checkup is a partnership between you and your doctor. By being prepared and open, you can work together to maintain and improve your health for years to come. Ready for your next checkup? Book an appointment at Raja Clinic today.</p>
        </div>
      </div>
    </article>
  );
}
