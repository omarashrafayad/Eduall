import AboutThreeWhiteBG from "@/features/main/about/components/AboutThreeWhiteBG";
import BrandTwo from "@/features/main/home/components/BrandTwo";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CounterOne from "@/features/main/home/components/CounterOne";
import FooterThree from "@/components/layout/FooterThree";
import HeaderOne from "@/components/layout/HeaderOne";
import TestimonialsThree from "@/features/main/home/components/TestimonialsThree";
import VideoOneV2 from "@/features/main/home/components/VideoOneV2";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"About Us 03"} />

      {/* AboutThreeWhiteBG */}
      <AboutThreeWhiteBG />

      {/* CounterOne */}
      <CounterOne />

      {/* BrandTwo */}
      <BrandTwo />

      {/* VideoOneV2 */}
      <VideoOneV2 />

      {/* TestimonialsThree */}
      <TestimonialsThree />

      {/* FooterThree */}
      <FooterThree />
    </>
  );
};

const AboutThreeTemplate = page;
export default AboutThreeTemplate;
