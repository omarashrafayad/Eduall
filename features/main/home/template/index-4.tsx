import AboutFour from "@/features/main/about/components/AboutFour";
import BannerFour from "@/features/main/home/components/BannerFour";
import CertificateThree from "@/features/main/home/components/CertificateThree";
import CounterThree from "@/features/main/home/components/CounterThree";
import FooterOne from "@/components/layout/FooterOne";
import FreeTrailOne from "@/features/main/home/components/FreeTrailOne";
import HeaderTwo from "@/components/layout/HeaderTwo";
import HowItWorkOne from "@/features/main/home/components/HowItWorkOne";
import PopularTeacherOne from "@/features/main/home/components/PopularTeacherOne";
import ReviewOne from "@/features/main/home/components/ReviewOne";
import SpecialistOne from "@/features/main/home/components/SpecialistOne";
import TuitionTypesOne from "@/features/main/home/components/TuitionTypesOne";
import WorkProcessOne from "@/features/main/home/components/WorkProcessOne";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderTwo />

      {/* BannerFour */}
      <BannerFour />

      {/* TuitionTypesOne */}
      <TuitionTypesOne />

      {/* AboutFour */}
      <AboutFour />

      {/* CounterThree */}
      <CounterThree />

      {/* PopularTeacherOne */}
      <PopularTeacherOne />

      {/* WorkProcessOne */}
      <WorkProcessOne />

      {/* FreeTrailOne */}
      <FreeTrailOne />

      {/* SpecialistOne */}
      <SpecialistOne />

      {/* ReviewOne */}
      <ReviewOne />

      {/* HowItWorkOne */}
      <HowItWorkOne />

      {/* CertificateThree */}
      <CertificateThree />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const Index4Template = page;
export default Index4Template;
