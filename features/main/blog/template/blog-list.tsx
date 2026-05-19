import BlogListInner from "@/features/main/blog/components/BlogListInner";
import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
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
      <Breadcrumb title={"Blog List"} />

      {/* BlogListInner */}
      <BlogListInner />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const BlogListTemplate = page;
export default BlogListTemplate;
