import AboutThree from "@/features/main/about/components/AboutThree";
import BannerThree from "@/features/main/home/components/BannerThree";
import BlogTwo from "@/features/main/blog/components/BlogTwo";
import BrandTwo from "@/features/main/home/components/BrandTwo";
import ChooseUsTwo from "@/features/main/about/components/ChooseUsTwo";
import CounterTwo from "@/features/main/home/components/CounterTwo";
import EventOne from "@/features/main/events/components/EventOne";
import FacultyOne from "@/features/main/instructor/components/FacultyOne";
import FooterThree from "@/components/layout/FooterThree";
import HeaderOne from "@/components/layout/HeaderOne";
import InfoTwo from "@/features/main/home/components/InfoTwo";
import TestimonialsThree from "@/features/main/home/components/TestimonialsThree";
import VideoOne from "@/features/main/home/components/VideoOne";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* HeaderOne */}
      <HeaderOne />

      {/* Animation */}
      <Animation />

      {/* BannerThree */}
      <BannerThree />

      {/* InfoTwo */}
      <InfoTwo />

      {/* AboutThree */}
      <AboutThree />

      {/* VideoOne */}
      <VideoOne />

      {/* CounterTwo */}
      <CounterTwo />

      {/* FacultyOne */}
      <FacultyOne />

      {/* ChooseUsTwo */}
      <ChooseUsTwo />

      {/* TestimonialsThree */}
      <TestimonialsThree />

      {/* EventOne */}
      <EventOne />

      {/* BlogTwo */}
      <BlogTwo />

      {/* BrandTwo */}
      <BrandTwo />

      {/* FooterThree */}
      <FooterThree />
    </>
  );
};

const Index3Template = page;
export default Index3Template;
