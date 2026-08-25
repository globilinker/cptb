import React from "react";

const cptbLogoImg = "/src/assets/images/cptb logo.jpeg";

interface CPTBLogoProps {
  className?: string;
  showText?: boolean;
  iconOnly?: boolean;
}

export const CPTBLogo: React.FC<CPTBLogoProps> = ({
  className = "h-11 w-11",
  showText = false,
  iconOnly = false,
}) => {
  return (
    <img
      src={cptbLogoImg}
      alt="CPTB Logo"
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};
