import React from "react";

const SocialLinks = () => {
  const socials = [{ name: "first" }, { name: "second" }, { name: "third" }];
  return (
    <ul className="flex h-full w-[40%] justify-between items-center gap-8 m-4 mx-0">
      {socials.map((item, i) => (
        <li>{item.name}</li>
      ))}
    </ul>
  );
};

export default SocialLinks;
