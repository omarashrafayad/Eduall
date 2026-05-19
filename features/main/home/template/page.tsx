import AboutOne from "@/features/main/about/components/AboutOne";
import BannerOne from "@/features/main/home/components/BannerOne";
import BlogOne from "@/features/main/blog/components/BlogOne";
import BrandOne from "@/features/main/home/components/BrandOne";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import ChooseUsOne from "@/features/main/about/components/ChooseUsOne";
import CounterOne from "@/features/main/home/components/CounterOne";
import ExploreCourseOne from "@/features/main/home/components/ExploreCourseOne";
import FeaturesOne from "@/features/main/home/components/FeaturesOne";
import FooterOne from "@/components/layout/FooterOne";
import HeaderOne from "@/components/layout/HeaderOne";
import InstructorOne from "@/features/main/instructor/components/InstructorOne";
import TestimonialsOne from "@/features/main/home/components/TestimonialsOne";
import Animation from "@/lib/Animation";




const page = () => {
  return (
    <>
      {/* HeaderOne */}
      <HeaderOne />

      {/* Animation */}
      <Animation />

      {/* BannerOne */}
      <BannerOne />

      {/* BrandOne */}
      <BrandOne />

      {/* FeaturesOne */}
      <FeaturesOne />

      {/* ExploreCourseOne */}
      <ExploreCourseOne />

      {/* AboutOne */}
      <AboutOne />

      {/* InstructorOne */}
      <InstructorOne />

      {/* CHooseUsOne */}
      <ChooseUsOne />

      {/* CounterOne */}
      <CounterOne />

      {/* TestimonialsOne */}
      <TestimonialsOne />

      {/* BlogOne */}
      <BlogOne />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const HomeTemplate = page;
export default HomeTemplate;
