import { useState } from "react";

const ProductTab2 = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof tabContent>("tab1");

  const tabContent = {
    tab1: "Hypertext Markup Language (HTML) is the standard markup language for documents designed to be displayed in a web browser. It defines the content and structure of web content.",
    tab2: "HTML elements are the building blocks of HTML pages. With HTML constructs, images and other objects such as interactive forms may be embedded into the rendered page.",
    tab3: "HTML can embed programs written in a scripting language such as JavaScript, which affects the behavior and content of web pages."
  };

  return (
    <div className="flex flex-col items-center justify-center w-full mx-auto overflow-hidden my-20">
      {/* Tabs Sidebar */}
      <div className=" text-xl flex items-center justify-center w-full  border-gray-300">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            className={`p-3 mr-4 text-left transform duration-200 ease-linear cursor-pointer ${
              activeTab === tab ? "font-bold text-black border-b-4 border-black " : "text-gray-500 hover:text-red-600"
            }`}
            onClick={() => setActiveTab(tab as keyof typeof tabContent)}
          >
            {tab === "tab1" ? "Description" : tab === "tab2" ? "Additional Information" : "Reviews"}
          </button>
        ))}
      </div>
      
      {/* Tabs Content */}
      <div className=" p-4 transition-opacity duration-300">
        <div key={activeTab} className="opacity-100">
          {tabContent[activeTab]}
        </div>
      </div>
    </div>
  );
};

export default ProductTab2;
