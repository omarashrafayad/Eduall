import Breadcrumb from "@/components/shared/Breadcrumb";
import CertificateOne from "@/features/main/home/components/CertificateOne";
import CheckoutInner from "@/features/main/checkout/components/CheckoutInner";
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
      <Breadcrumb title={"Checkout"} />

      {/* CheckoutInner */}
      <CheckoutInner />

      {/* CertificateOne */}
      <CertificateOne />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const CheckoutTemplate = page;
export default CheckoutTemplate;
