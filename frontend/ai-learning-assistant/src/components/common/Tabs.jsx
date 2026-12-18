import React from 'react';

const Tabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <div className="w-full">
      <div className="border-b border-slate-200/80">
        <nav className="flex gap-2 overflow-x-auto" aria-label="Tabs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.name;
            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`relative pb-3.5 px-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-emerald-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="py-6">
        {tabs.map((tab) => {
          if (tab.name !== activeTab) return null;
          return <div key={tab.name}>{tab.content}</div>;
        })}
      </div>
    </div>
  );
};

export default Tabs;
