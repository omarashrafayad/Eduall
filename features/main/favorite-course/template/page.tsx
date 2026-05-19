import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import FavoriteCourseInner from "@/features/main/favorite-course/components/FavoriteCourseInner";
import FooterOne from "@/components/layout/FooterOne";
import HeaderOne from "@/components/layout/HeaderOne";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"Favorite Courses"} />

      {/* FavoriteCourseInner */}
      <FavoriteCourseInner />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const FavoriteCourseTemplate = page;
export default FavoriteCourseTemplate;
