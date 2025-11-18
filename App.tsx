import React, { useState, useMemo } from 'react';
import { X, ChevronDown, Download } from 'lucide-react';
import { clinicalData } from './data/clinicalData';
import TreatmentCard from './components/TreatmentCard';
import TabContent from './components/TabContent';
import { TreatmentData } from './types';

const SkymedicLogo = ({ className = "h-12" }: { className?: string }) => (
  <svg 
    viewBox="0 0 300 80" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    aria-labelledby="skymedic-logo-title"
  >
    <title id="skymedic-logo-title">Skymedic</title>
    {/* Icon: 3 Dots structure */}
    <circle cx="25" cy="25" r="13" fill="#499fcc" />
    <circle cx="25" cy="55" r="13" fill="#499fcc" />
    <circle cx="52" cy="40" r="13" fill="#499fcc" />
    
    {/* Text: skymedic */}
    <text 
      x="80" 
      y="58" 
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
      fontWeight="700" 
      fontSize="52" 
      fill="#499fcc" 
      letterSpacing="-1"
    >
      skymedic
    </text>
  </svg>
);

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const treatments = useMemo(() => Object.entries(clinicalData), []);

  const handleTreatmentClick = (treatment: TreatmentData) => {
    setSelectedTreatment(treatment);
    setActiveTab('overview');
    
    // Smooth scroll to details view on mobile
    setTimeout(() => {
      const detailsElement = document.getElementById('treatment-details');
      if (detailsElement) {
        detailsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-50 font-sans print:hidden">
        {/* Header Section */}
        <header className="border-b border-gray-200 bg-white sticky top-0 z-30 shadow-sm">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                  Clinical PDT Dashboard
                </h1>
                <p className="mt-2 text-gray-600 text-sm md:text-base">
                  Evidence-Based Photobiodynamic Therapy Protocols
                </p>
                
                {/* Legend */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-500">
                  <span className="flex items-center gap-1.5 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                    <span className="block w-2 h-2 rounded-full bg-emerald-600"></span>
                    Clinical Trial (Melasma)
                  </span>
                  <span className="flex items-center gap-1.5 bg-red-50 px-2 py-1 rounded-full border border-red-100">
                    <span className="block w-2 h-2 rounded-full bg-red-600"></span>
                    Clinical Cases (Wrinkles)
                  </span>
                  <span className="flex items-center gap-1.5 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                    <span className="block w-2 h-2 rounded-full bg-amber-500"></span>
                    28-Day Study (Rosacea)
                  </span>
                  <span className="flex items-center gap-1.5 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                    <span className="block w-2 h-2 rounded-full bg-blue-600"></span>
                    Protocol Only (Acne)
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex justify-end">
                  <SkymedicLogo className="h-14 md:h-16 w-auto" />
                </div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-medium">
                  Listen, understand and innovate
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow bg-gray-50 px-4 md:px-6 py-8 md:py-12">
          <div className="mx-auto max-w-7xl">
            
            {/* Grid of Treatments */}
            <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {treatments.map(([key, treatment]) => (
                <TreatmentCard
                  key={key}
                  treatment={treatment}
                  isSelected={selectedTreatment?.name === treatment.name}
                  onClick={() => handleTreatmentClick(treatment)}
                />
              ))}
            </div>

            {/* Detailed View */}
            {selectedTreatment && (
              <div 
                id="treatment-details" 
                className="rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden transition-all duration-500 ease-in-out animate-fade-in-up"
              >
                {/* Header of Details */}
                <div 
                  className="px-6 md:px-8 py-6 text-white relative overflow-hidden" 
                  style={{ backgroundColor: selectedTreatment.color }}
                >
                   <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
                   <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-black opacity-5 rounded-full blur-2xl pointer-events-none"></div>

                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
                        {selectedTreatment.name}
                      </h2>
                      <div className="mt-2 inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm border border-white/10">
                        <span className="font-mono font-semibold">{selectedTreatment.wavelength}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 rounded-full px-4 py-2 bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md border border-white/10 shadow-sm text-sm font-medium"
                        title="Export as PDF"
                      >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Export PDF</span>
                      </button>
                      <button
                        onClick={() => setSelectedTreatment(null)}
                        className="rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md border border-white/10 shadow-sm"
                        aria-label="Close details"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tabs Navigation */}
                <div className="border-b border-gray-200 sticky top-0 bg-white z-20 overflow-x-auto scrollbar-hide">
                  <div className="flex min-w-max px-6">
                    {['overview', 'protocol', 'evidence', 'mechanism', 'conclusions'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`relative whitespace-nowrap px-6 py-4 text-sm font-semibold transition-all focus:outline-none ${
                          activeTab === tab
                            ? 'text-gray-900'
                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        {activeTab === tab && (
                          <span 
                            className="absolute bottom-0 left-0 h-1 w-full rounded-t-full transition-all" 
                            style={{ backgroundColor: selectedTreatment.color }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8 min-h-[400px] bg-white">
                  <TabContent treatment={selectedTreatment} activeTab={activeTab} />
                </div>
              </div>
            )}
            
            {!selectedTreatment && (
              <div className="mt-12 text-center py-12 bg-white rounded-xl border border-dashed border-gray-300 text-gray-400">
                <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-2xl">👋</div>
                <p className="text-lg font-medium text-gray-500">Select a treatment above to view clinical details</p>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
          <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
             <p>&copy; {new Date().getFullYear()} Clinical Dashboard. All rights reserved.</p>
             <p className="mt-2 md:mt-0">Evidence-Based Medicine • Clinical Data Visualization</p>
          </div>
        </footer>
      </div>

      {/* Print Layout (Visible only during print) */}
      {selectedTreatment && (
        <div className="hidden print:block print:w-full bg-white p-8">
          {/* Print Header */}
          <div className="flex justify-between items-end border-b-2 border-gray-900 pb-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{selectedTreatment.name}</h1>
              <p className="text-gray-600 mt-1">{selectedTreatment.wavelength}</p>
            </div>
            <div className="text-right">
              <div className="flex justify-end mb-2">
                <SkymedicLogo className="h-16 w-auto" />
              </div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mt-1">Listen, understand and innovate</div>
              <div className="text-xs text-gray-400 mt-1">{new Date().toLocaleDateString()}</div>
            </div>
          </div>
          
          {/* Sequential Sections */}
          <div className="space-y-10">
            <section className="break-inside-avoid">
               <div className="mb-4 border-b border-gray-200 pb-2">
                   <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700">Overview</h2>
               </div>
               <TabContent treatment={selectedTreatment} activeTab="overview" />
            </section>

            <section className="break-inside-avoid">
                <div className="mb-4 border-b border-gray-200 pb-2">
                   <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700">Protocol</h2>
               </div>
               <TabContent treatment={selectedTreatment} activeTab="protocol" />
            </section>
            
            <section className="break-inside-avoid">
                <div className="mb-4 border-b border-gray-200 pb-2">
                   <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700">Evidence Base</h2>
               </div>
               <TabContent treatment={selectedTreatment} activeTab="evidence" />
            </section>

            <section className="break-inside-avoid">
                <div className="mb-4 border-b border-gray-200 pb-2">
                   <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700">Mechanism</h2>
               </div>
               <TabContent treatment={selectedTreatment} activeTab="mechanism" />
            </section>

            <section className="break-inside-avoid">
                <div className="mb-4 border-b border-gray-200 pb-2">
                   <h2 className="text-xl font-bold uppercase tracking-wider text-gray-700">Conclusions</h2>
               </div>
               <TabContent treatment={selectedTreatment} activeTab="conclusions" />
            </section>
          </div>
          
          {/* Print Footer */}
          <div className="fixed bottom-0 left-0 w-full text-center text-[10px] text-gray-400 border-t pt-2">
             Generated via Clinical PDT Dashboard • Skymedic • {new Date().getFullYear()}
          </div>
        </div>
      )}
    </>
  );
}