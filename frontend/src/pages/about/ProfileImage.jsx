import profilepic from "@assets/profilepic.jpeg";

// zoom: 1.0 = fit, higher values zoom in. position: CSS object-position e.g. "center", "top", "50% 20%"
const ProfileImage = ({ zoom = 1.1, position = "center" }) => {
  return (
    <div className="w-60 h-60 rounded-full overflow-hidden shrink-0 m-8">
      <img
        src={profilepic}
        alt="Profile"
        className="w-full h-full object-cover"
        style={{ objectPosition: position, transform: `scale(${zoom})` }}
      />
    </div>
  );
};

export default ProfileImage;
