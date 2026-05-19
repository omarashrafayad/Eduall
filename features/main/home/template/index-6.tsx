import AboutFive from "@/features/main/about/components/AboutFive";
import BannerSix from "@/features/main/home/components/BannerSix";
import ChildFuture from "@/features/main/about/components/ChildFuture";
import ExploreCourseThree from "@/features/main/home/components/ExploreCourseThree";
import FaqThree from "@/features/main/faq/components/FaqThree";
import FooterFive from "@/components/layout/FooterFive";
import HeaderThree from "@/components/layout/HeaderThree";
import PopularTeacherTwo from "@/features/main/home/components/PopularTeacherTwo";
import TestimonialsFive from "@/features/main/home/components/TestimonialsFive";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderThree */}
      <HeaderThree />

      {/* BannerSix */}
      <BannerSix />

      {/* AboutFive */}
      <AboutFive />

      {/* ExploreCourseThree */}
      <ExploreCourseThree />

      {/* ChildFuture */}
      <ChildFuture />

      {/* PopularTeacherTwo */}
      <PopularTeacherTwo />

      {/* FaqThree */}
      <FaqThree />

      {/* TestimonialsFive */}
      <TestimonialsFive />

      {/* FooterFive */}
      <FooterFive />
    </>
  );
};

const Index6Template = page;
export default Index6Template;
