import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BLOG_POSTS } from '@/lib/constants.tsx';

const post = BLOG_POSTS.find(p => p.slug === 'healthy-lifestyle-tips');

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
              data-ai-hint="healthy food"
            />
          </div>

          <p>{post.summary} In today's fast-paced world, it's easy to neglect our health. However, making small, consistent changes can lead to significant improvements in your physical and mental well-being. Here are five simple yet powerful tips to help you build a healthier lifestyle.</p>
          
          <h3>1. Prioritize a Balanced Diet</h3>
          <p>Nutrition is the foundation of good health. Focus on a diet rich in whole foods like fruits, vegetables, lean proteins, and whole grains. Try to minimize processed foods, sugary drinks, and excessive saturated fats. Remember, it's about balance, not perfection. Allow yourself occasional treats without guilt.</p>
          
          <h3>2. Stay Hydrated</h3>
          <p>Water is essential for nearly every function in your body. Aim to drink at least 8 glasses (about 2 liters) of water a day. Carrying a reusable water bottle can be a great reminder. If you find plain water boring, try infusing it with lemon, cucumber, or berries.</p>

          <h3>3. Move Your Body Regularly</h3>
          <p>Find a form of physical activity you enjoy. It doesn't have to be intense gym sessions. It could be a brisk walk, a bike ride, dancing, or yoga. Aim for at least 30 minutes of moderate exercise most days of the week. Regular movement boosts your mood, improves sleep, and strengthens your body.</p>
          
          <h3>4. Get Quality Sleep</h3>
          <p>Sleep is when your body repairs and recharges. Most adults need 7-9 hours of quality sleep per night. Create a relaxing bedtime routine, avoid screens before bed, and make sure your bedroom is dark, quiet, and cool. Consistent sleep patterns, even on weekends, can make a huge difference.</p>

          <h3>5. Practice Mindfulness</h3>
          <p>Your mental health is just as important as your physical health. Incorporate mindfulness practices like meditation, deep breathing exercises, or simply taking a few moments to be present each day. This can help reduce stress, improve focus, and increase your overall sense of well-being.</p>

          <p>By integrating these five tips into your daily routine, you can take significant steps towards a healthier and happier life. Start small, be patient with yourself, and celebrate your progress along the way. For personalized advice, schedule a consultation with Dr. Raja today.</p>
        </div>
      </div>
    </article>
  );
}
