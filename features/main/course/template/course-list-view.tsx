import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import CourseListView from "@/features/main/course/components/CourseListView";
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
      <Breadcrumb title={"Courses List View"} />

      {/* CourseListView */}
      <CourseListView />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const CourseListViewTemplate = page;
export default CourseListViewTemplate;
