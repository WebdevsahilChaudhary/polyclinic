import { Stethoscope } from 'lucide-react';
import Link from 'next/link';
import type { FC } from 'react';

const Logo: FC = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Stethoscope className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold text-foreground">
        Dhanwantri Polyclinic
      </span>
    </Link>
  );
};

export default Logo;
