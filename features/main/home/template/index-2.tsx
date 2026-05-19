import AboutTwo from "@/features/main/about/components/AboutTwo";
import BannerTwo from "@/features/main/home/components/BannerTwo";
import CategoryOne from "@/features/main/home/components/CategoryOne";
import CertificateTwo from "@/features/main/home/components/CertificateTwo";
import ExploreCourseTwo from "@/features/main/home/components/ExploreCourseTwo";
import FaqOne from "@/features/main/faq/components/FaqOne";
import FeaturesTwo from "@/features/main/home/components/FeaturesTwo";
import FooterTwo from "@/components/layout/FooterTwo";
import HeaderOne from "@/components/layout/HeaderOne";
import InfoSectionOne from "@/features/main/home/components/InfoSectionOne";
import JoinCommunityOne from "@/features/main/home/components/JoinCommunityOne";
import TestimonialsTwo from "@/features/main/home/components/TestimonialsTwo";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* HeaderOne */}
      <HeaderOne />

      {/* Animation */}
      <Animation />

      {/* BannerTwo */}
      <BannerTwo />

      {/* InfoSectionOne */}
      <InfoSectionOne />

      {/* CategoryOne */}
      <CategoryOne />

      {/* AboutTwo */}
      <AboutTwo />

      {/* FeaturesTwo */}
      <FeaturesTwo />

      {/* CertificateTwo */}
      <CertificateTwo />

      {/* ExploreCourseTwo */}
      <ExploreCourseTwo />

      {/* TestimonialsTwo */}
      <TestimonialsTwo />

      {/* JoinCommunityOne */}
      <JoinCommunityOne />

      {/* FaqOne */}
      <FaqOne />

      {/* FooterTwo */}
      <FooterTwo />
    </>
  );
};

const Index2Template = page;
export default Index2Template;
