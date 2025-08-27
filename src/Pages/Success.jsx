import React, { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

const Success = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, [third]);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {loading ? (
        <PropagateLoader className="mb-8" />
      ) : (
        <div>
          <h2 className="text-5xl font-bold ">Order Success Full</h2>
          <h3 className="text-2xl">Your order will be coming soon</h3>
        </div>
      )}
    </div>
  );
};

export default Success;
