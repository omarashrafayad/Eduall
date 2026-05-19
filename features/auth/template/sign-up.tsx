import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterOne from "@/components/layout/FooterOne";
import HeaderOne from "@/components/layout/HeaderOne";
import SignUpInner from "@/features/auth/components/SignUpInner";
import Animation from "@/lib/Animation";



const page = () => {
  return (
    <>
      {/* Animation */}
      <Animation />

      {/* HeaderTwo */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title={"Sign Up"} />

      {/* SignUpInner */}
      <SignUpInner />

      {/* FooterOne */}
      <FooterOne />
    </>
  );
};

const SignUpTemplate = page;
export default SignUpTemplate;
