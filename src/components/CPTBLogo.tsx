import React from "react";
import cptbLogoImg from "../assets/images/cptb logo.jpeg";

interface CPTBLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const CPTBLogo: React.FC<CPTBLogoProps> = ({
  className = "h-11 w-11",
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
