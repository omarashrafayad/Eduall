import BannerFive from "@/features/main/home/components/BannerFive";
import CounterFour from "@/features/main/home/components/CounterFour";
import FeaturesThree from "@/features/main/home/components/FeaturesThree";
import FooterFour from "@/components/layout/FooterFour";
import GallerySectionTwo from "@/features/main/gallery/components/GallerySectionTwo";
import HeaderThree from "@/components/layout/HeaderThree";
import InstructorTwo from "@/features/main/instructor/components/InstructorTwo";
import KidsCourses from "@/features/main/home/components/KidsCourses";
import MarqueeOne from "@/features/main/home/components/MarqueeOne";
import PopularTwo from "@/features/main/home/components/PopularTwo";
import TestimonialsFour from "@/features/main/home/components/TestimonialsFour";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderThree */}
      <HeaderThree />

      {/* BannerFive */}
      <BannerFive />

      {/* FeaturesThree */}
      <FeaturesThree />

      {/* KidsCourses */}
      <KidsCourses />

      {/* CounterFour */}
      <CounterFour />

      {/* MarqueeOne */}
      <MarqueeOne />

      {/* GallerySectionTwo */}
      <GallerySectionTwo />

      {/* InstructorTwo */}
      <InstructorTwo />

      {/* PopularTwo */}
      <PopularTwo />

      {/* TestimonialsFour */}
      <TestimonialsFour />

      {/* FooterFour */}
      <FooterFour />
    </>
  );
};

const Index5Template = page;
export default Index5Template;
