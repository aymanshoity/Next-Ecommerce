import { useState } from "react";

const ProductTab2 = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof tabContent>("tab1");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const tabContent = {
    tab1: "Hypertext Markup Language (HTML) is the standard markup language for documents designed to be displayed in a web browser. It defines the content and structure of web content.",
    tab2: "HTML elements are the building blocks of HTML pages. With HTML constructs, images and other objects such as interactive forms may be embedded into the rendered page.",
    tab3: "HTML can embed programs written in a scripting language such as JavaScript, which affects the behavior and content of web pages."
  };

  const handleTabChange = (newTab: keyof typeof tabContent) => {
    if (newTab === activeTab) return;
    
    setIsTransitioning(true);
    
    setTimeout(() => {
      setActiveTab(newTab);
      setIsTransitioning(false);
    }, 150);
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case "tab1": return "Description";
      case "tab2": return "Additional Information";
      case "tab3": return "Reviews";
      default: return tab;
    }
  };

  return (
    <div className="w-full mx-auto my-20">
      {/* Desktop: Horizontal layout */}
      <div className="hidden md:flex flex-col items-center justify-center w-full overflow-hidden">
        {/* Tabs Header */}
        <div className="text-xl flex items-center justify-center w-full border-gray-300 mb-6">
          {Object.keys(tabContent).map((tab, index) => (
            <button
              key={tab}
              className={`p-3 mr-4 last:mr-0 text-center transition-all duration-500 ease-out relative overflow-hidden ${
                activeTab === tab 
                  ? "font-semibold text-black transform scale-105" 
                  : "text-gray-500 hover:text-red-600 hover:transform hover:scale-102"
              }`}
              onClick={() => handleTabChange(tab as keyof typeof tabContent)}
            >
              {/* Active tab underline */}
              <div 
                className={`absolute bottom-0 left-1/2 h-0.5 bg-black transition-all duration-500 ease-out transform -translate-x-1/2 ${
                  activeTab === tab ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
              
              {/* Hover underline */}
              <div 
                className={`absolute bottom-0 left-1/2 h-0.5 bg-red-600 transition-all duration-300 ease-out transform -translate-x-1/2 ${
                  activeTab !== tab ? "hover:w-full hover:opacity-70" : ""
                } ${activeTab === tab ? "w-0 opacity-0" : "w-0 opacity-0"}`}
              />
              
              <span className="relative z-10 transition-all duration-300 ease-out">
                {getTabLabel(tab)}
              </span>
            </button>
          ))}
        </div>
               
        {/* Tabs Content */}
        <div className="w-full p-6 relative">
          <div 
            className={`transition-all duration-300 ease-in-out transform ${
              isTransitioning 
                ? "opacity-0 translate-y-2" 
                : "opacity-100 translate-y-0"
            }`}
          >
            <p className="text-gray-700 leading-relaxed text-center">
              {tabContent[activeTab]}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile: Simple accordion layout */}
      <div className="md:hidden space-y-4">
        {Object.keys(tabContent).map((tab, index) => (
          <div key={tab}>
            <button
              className={`w-full  text-left  transition-all duration-300 ease-in-out ${
                activeTab === tab 
                  ? "font-semibold text-black" 
                  : "text-gray-700"
              }`}
              onClick={() => handleTabChange(tab as keyof typeof tabContent)}
            >
              {getTabLabel(tab)}
            </button>
            
            <div 
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                activeTab === tab 
                  ? "max-h-96 opacity-100 mt-2" 
                  : "max-h-0 opacity-0"
              }`}
            >
              <div 
                className={`pl-4 transition-all duration-300 ease-in-out transform ${
                  isTransitioning && activeTab === tab
                    ? "opacity-0 translate-y-2" 
                    : "opacity-100 translate-y-0"
                }`}
              >
                <p className="text-gray-700 text-sm leading-relaxed">
                  {tabContent[tab as keyof typeof tabContent]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTab2;
