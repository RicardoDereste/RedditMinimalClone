import React from "react";
import "./Avatar.css";

const Avatar = (props) => {
  const { name } = props;

  return (
    <img
      src={`https://api.dicebear.com/8.x/pixel-art/svg?seed=${name}&size=40`}
      alt={`${name} profile`}
      className="avatar-profile-image"
    />
  );
};

export default Avatar;
