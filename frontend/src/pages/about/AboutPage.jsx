import ProfileImage from "@pages/about/ProfileImage";
import Summary from "@pages/about/Summary";
import SocialLinks from "@pages/about/SocialLinks";

const AboutPage = () => {
  return (
    <div className="flex flex-col items-center py-2">
      <div className="w-full max-w-2xl">
        <div className="flex justify-center">
          <ProfileImage />
        </div>
        <Summary />
      </div>
    </div>
  );
};

export default AboutPage;
