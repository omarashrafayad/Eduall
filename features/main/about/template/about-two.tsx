import AboutTwo from "@/features/main/about/components/AboutTwo";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateTwo from "@/features/main/home/components/CertificateTwo";
import FeaturesTwo from "@/features/main/home/components/FeaturesTwo";
import FooterThree from "@/components/layout/FooterThree";
import HeaderOne from "@/components/layout/HeaderOne";
import InfoSectionOne from "@/features/main/home/components/InfoSectionOne";
import JoinCommunityOne from "@/features/main/home/components/JoinCommunityOne";
import TestimonialsTwo from "@/features/main/home/components/TestimonialsTwo";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"About Us 02"} />

      {/* FeaturesTwo */}
      <FeaturesTwo />

      {/* InfoSectionOne */}
      <InfoSectionOne />

      {/* AboutTwo */}
      <AboutTwo />

      {/* CertificateTwo */}
      <CertificateTwo />

      {/* JoinCommunityOne */}
      <JoinCommunityOne />

      {/* TestimonialsTwo */}
      <TestimonialsTwo />

      {/* FooterThree */}
      <FooterThree />
    </>
  );
};

const AboutTwoTemplate = page;
export default AboutTwoTemplate;
