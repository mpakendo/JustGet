import Image from 'next/image';

interface BrandLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function BrandLogo({
  size = 80,
  className,
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="Just Get"
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
