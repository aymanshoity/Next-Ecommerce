import { useState } from "react";

const ProductTabs = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof tabContent>("tab1");

  const tabContent = {
    tab1: "Hypertext Markup Language (HTML) is the standard markup language for documents designed to be displayed in a web browser. It defines the content and structure of web content.",
    tab2: "HTML elements are the building blocks of HTML pages. With HTML constructs, images and other objects such as interactive forms may be embedded into the rendered page.",
    tab3: "HTML can embed programs written in a scripting language such as JavaScript, which affects the behavior and content of web pages."
  };

  return (
    <div className="flex md:flex-row flex-col w-full mx-auto overflow-hidden my-20">
      {/* Tabs Sidebar */}
      <div className="w-1/4 text-xl flex flex-col md:border-r border-gray-300">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            className={`p-3 text-left transition-all duration-300 ${
              activeTab === tab ? "font-bold text-black border-l-4 border-black pl-2" : "text-gray-500 hover:text-red-600"
            }`}
            onClick={() => setActiveTab(tab as keyof typeof tabContent)}
          >
            {tab === "tab1" ? "Description" : tab === "tab2" ? "Additional Information" : "Reviews"}
          </button>
        ))}
      </div>
      
      {/* Tabs Content */}
      <div className="w-3/4 p-4 transition-opacity duration-300">
        <div key={activeTab} className="opacity-100">
          {tabContent[activeTab]}
        </div>
      </div>
    </div>
  );
};

export default ProductTabs;
