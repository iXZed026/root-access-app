import React, { forwardRef } from "react";

type Props = {
    className?: string;
    src?: string;
};

const ProfileImage = forwardRef<HTMLImageElement, Props>(({ className, src }, ref) => {

    const imageSrc =
        !src || src.trim() === ""
            ? "/images/emptyProfile.png"
            : src;

    return (
        <img
            className={className}
            src={imageSrc}
            alt="My Profile"
            ref={ref}
        />
    );
}
);

export default ProfileImage;