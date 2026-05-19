import AboutOne from "@/features/main/about/components/AboutOne";
import BrandTwo from "@/features/main/home/components/BrandTwo";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import ChooseUsOne from "@/features/main/about/components/ChooseUsOne";
import CounterOne from "@/features/main/home/components/CounterOne";
import FooterOne from "@/components/layout/FooterOne";
import HeaderOne from "@/components/layout/HeaderOne";
import InstructorOne from "@/features/main/instructor/components/InstructorOne";
import TestimonialsOne from "@/features/main/home/components/TestimonialsOne";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"About Us"} />

      {/* AboutOne */}
      <AboutOne />

      {/* InstructorOne */}
      <InstructorOne />

      {/* ChooseUsOne */}
      <ChooseUsOne />

      {/* CounterOne */}
      <CounterOne />

      {/* TestimonialsOne */}
      <TestimonialsOne />

      {/* BrandTwo */}
      <BrandTwo />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const AboutTemplate = page;
export default AboutTemplate;
