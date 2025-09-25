"use client";

import MyDashboard from "@/components/dashboard/my-dashboard";

const index = () => {
  // Default empty arrays to prevent undefined errors
  const defaultProps = {
    properties: [],
    enqueryProperty: [],
    enqueryLanding: [],
    enquery: []
  };

  return (
    <>
      <MyDashboard {...defaultProps} />
    </>
  );
};

export default index;