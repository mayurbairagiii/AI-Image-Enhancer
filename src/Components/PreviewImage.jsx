import React from "react";
import Loading from "./Loading";

const PreviewImage = (props) => {
  return (
    <div className="h-[200px] sm:h-[250px] md:h-[20vw] w-full md:w-[40vw] mt-5 flex flex-col md:flex-row gap-5">
      
      {/* Original Image */}
      <div className="bg-white w-full md:w-[50%] h-full text-center rounded-lg overflow-hidden relative flex flex-col items-center justify-center">
        <div className="bg-black px-2 py-2 font-semibold absolute top-0 w-full">
          Original Image
        </div>
        {props.upload ? (
          <img
            className="h-full w-full object-cover"
            src={props.upload}
            alt=""
          />
        ) : (
          <h2 className="text-black font-semibold text-gray-400">
            No Image Selected
          </h2>
        )}
      </div>

      {/* Enhanced Image */}
      <div className="bg-white w-full md:w-[50%] h-full text-center rounded-lg overflow-hidden flex flex-col items-center justify-center relative">
        <div className="bg-blue-900 px-2 py-2 font-semibold absolute top-0 w-full">
          Enhanced Image
        </div>

        {props.preview && !props.loading && (
          <img
            className="h-full w-full object-cover absolute top-0 left-0"
            src={props.preview}
            alt="Enhanced"
          />
        )}

        {props.loading ? (
          <Loading />
        ) : (
          <h1 className="text-gray-400 font-semibold">
            No Enhanced Image
          </h1>
        )}
      </div>
    </div>
  );
};

export default PreviewImage;