import { useState } from "react";

export const useShowModal = () => {
  const [showModl, setShowmosal] = useState<boolean>(false);

  const handleModdal = () => {
    setShowmosal((prev) => !prev);
  };

  return {
    handleModdal,
    showModl,
  };
};
