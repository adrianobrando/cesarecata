import AnimatedText from "./AnimatedText";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";
import Button from "./Button";
import HeroVideo from "./HeroVideo";
import TitleText from "./TitleText";

type HeroProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  home?: boolean;
  videoUrl?: string;
  cta?: {
    label: string;
    href: string;
  };
};

const breadcrumbsFor = (title: string): BreadcrumbItem[] => [
  { label: "Home", href: "/" },
  { label: title },
];

export default function Hero({ title, subtitle, breadcrumbs, home = false, videoUrl, cta }: HeroProps) {
  const breadcrumbItems = breadcrumbs ?? breadcrumbsFor(title);

  return (
    <section
      className={`relative flex items-center ${
        home
          ? "-mt-20 min-h-[90vh] bg-dark-blue bg-cover bg-center pb-20 pt-40"
          : "-mt-20 min-h-64 pb-12 pt-28 sm:pb-16 sm:pt-32"
      }`}
      style={home ? { backgroundImage: 'url("/images/bg_cesare-header1.webp")' } : undefined}
    >
      {home ? (
        <>
          {videoUrl && <HeroVideo src={videoUrl} poster="/images/bg_cesare-header1.webp" />}
          <div aria-hidden="true" className="absolute inset-0 bg-[#102b42]/70" />
        </>
      ) : (
        <div aria-hidden="true" className="hero-background absolute inset-0" />
      )}
      <div className="site-container relative text-white">
        <AnimatedText as="h1" className={`font-display font-normal leading-[1.05] ${home ? "max-w-4xl text-5xl sm:text-6xl lg:text-7xl" : "text-5xl sm:text-6xl lg:text-7xl"}`}>
          <TitleText text={title} />
        </AnimatedText>
        {breadcrumbItems.length > 0 && <Breadcrumb items={breadcrumbItems} />}
        {subtitle && (
          <p className="mt-6 max-w-3xl text-pretty text-xl font-normal leading-relaxed sm:text-2xl">
            {subtitle}
          </p>
        )}
        {cta && (
          <Button href={cta.href} variant="inverse" className="mt-8">
            {cta.label}
          </Button>
        )}
      </div>
    </section>
  );
}
