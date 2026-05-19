import AboutFourV2 from "@/features/main/about/components/AboutFourV2";
import BrandTwo from "@/features/main/home/components/BrandTwo";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CounterThreeV2 from "@/features/main/home/components/CounterThreeV2";
import FooterThree from "@/components/layout/FooterThree";
import HeaderOne from "@/components/layout/HeaderOne";
import PopularTeacherOne from "@/features/main/home/components/PopularTeacherOne";
import ReviewOne from "@/features/main/home/components/ReviewOne";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"About Us 04"} />

      {/* AboutFourV2 */}
      <AboutFourV2 />

      {/* CounterThree */}
      <CounterThreeV2 />

      {/* PopularTeacherOne */}
      <PopularTeacherOne />

      {/* ReviewOne */}
      <ReviewOne />

      {/* BrandTwo */}
      <BrandTwo />

      {/* FooterThree */}
      <FooterThree />
    </>
  );
};

const AboutFourTemplate = page;
export default AboutFourTemplate;
