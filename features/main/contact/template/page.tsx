import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import ContactInner from "@/features/main/contact/components/ContactInner";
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
      <Breadcrumb title={"Contact"} />

      {/* ContactInner */}
      <ContactInner />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const ContactTemplate = page;
export default ContactTemplate;
