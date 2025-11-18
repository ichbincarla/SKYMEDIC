import React, { memo } from 'react';
import { TreatmentData } from '../types';

interface TabContentProps {
  treatment: TreatmentData;
  activeTab: string;
}

const TabContent = memo(({ treatment, activeTab }: TabContentProps) => {
  if (activeTab === 'overview' && treatment.studyDetails) {
    return (
      <div className="space-y-6 animate-fade-in print:animate-none">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 print:text-xl">Clinical Evidence Overview</h3>
          <p className="mt-1 text-sm text-gray-600 print:text-gray-800">{treatment.studyDetails.source}</p>
          <p className="mt-1 text-xs font-semibold" style={{ color: treatment.color }}>
            Evidence Level: {treatment.studyDetails.evidenceLevel}
          </p>
          {treatment.studyDetails.note && (
            <p className="mt-2 text-xs italic text-gray-600 bg-yellow-50 p-3 rounded border border-yellow-200 print:border-gray-300">
              {treatment.studyDetails.note}
            </p>
          )}
          {treatment.studyDetails.reference && (
            <p className="mt-2 text-xs text-blue-600 print:text-black">
              Reference: <a href={treatment.studyDetails.reference} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-800 print:no-underline">
                Link to document
              </a>
            </p>
          )}
        </div>

        {treatment.studyDetails.location && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 print:grid-cols-2 print:gap-4">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 print:bg-white print:border-gray-300">
              <h4 className="font-semibold text-gray-900">Study Parameters</h4>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium text-right">{treatment.studyDetails.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sample Size:</span>
                  <span className="font-medium text-right">{treatment.studyDetails.patients} patients</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium text-right">{treatment.studyDetails.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age Range:</span>
                  <span className="font-medium text-right">{treatment.studyDetails.ageRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Follow-up:</span>
                  <span className="font-medium text-right">{treatment.studyDetails.followUp}</span>
                </div>
              </div>
            </div>

            {treatment.studyDetails.phototypes && (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-5 print:bg-white print:border-gray-300">
                <h4 className="font-semibold text-gray-900">Fitzpatrick Phototypes</h4>
                <div className="mt-4 space-y-3">
                  {Object.entries(treatment.studyDetails.phototypes).map(([type, percentage]) => (
                    <div key={type}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-gray-600">{type}</span>
                        <span className="font-medium">{percentage}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden print:bg-gray-100">
                        <div 
                          className="h-2 rounded-full transition-all duration-500 ease-out print:duration-0" 
                          style={{ 
                            width: percentage, 
                            backgroundColor: treatment.color 
                          }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {treatment.clinicalFindings && (
          <div className="rounded-lg border border-gray-200 bg-blue-50 p-5 print:bg-white print:border-gray-300">
            <h4 className="font-semibold text-gray-900">Clinical Findings</h4>
            <div className="mt-3 space-y-2 text-sm">
              {Object.entries(treatment.clinicalFindings).map(([key, value]) => (
                <div key={key} className="flex items-start gap-2">
                  <span className="font-bold" style={{ color: treatment.color }}>•</span>
                  <span className="text-gray-700 leading-relaxed">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {treatment.clinicalStudy && (
          <div className="rounded-lg border border-gray-200 bg-blue-50 p-5 print:bg-white print:border-gray-300">
            <h4 className="font-semibold text-gray-900">Clinical Study: {treatment.clinicalStudy.ingredient}</h4>
            <div className="mt-3 space-y-2 text-sm">
              <div><strong>Duration:</strong> {treatment.clinicalStudy.duration}</div>
              <div><strong>Measurement:</strong> {treatment.clinicalStudy.measurement}</div>
              <div className="pt-2 border-t border-blue-200 mt-2 print:border-gray-200">
                <strong>Result:</strong> {treatment.clinicalStudy.result}
              </div>
            </div>
          </div>
        )}

        {treatment.clinicalCases && (
          <div className="rounded-lg border border-gray-200 bg-green-50 p-5 print:bg-white print:border-gray-300">
            <h4 className="font-semibold text-gray-900">Clinical Cases Documented</h4>
            <div className="mt-3 space-y-4">
              {treatment.clinicalCases.map((caseItem, idx) => (
                <div key={idx} className="text-sm">
                  {caseItem.area && (
                    <>
                      <div className="font-semibold text-gray-800 mb-2">{caseItem.area}:</div>
                      <ul className="ml-4 space-y-1">
                        {caseItem.results?.map((result, ridx) => (
                          <li key={ridx} className="flex items-start gap-2">
                            <span style={{ color: treatment.color }}>✓</span>
                            <span className="text-gray-700">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {caseItem.timeline && (
                    <div className="italic text-gray-600 mt-2">
                      {caseItem.timeline} {caseItem.note && `- ${caseItem.note}`}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {treatment.outcomes && treatment.outcomes.length > 0 && (
          <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm print:shadow-none">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200 bg-gray-100 print:bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Parameter</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Result</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {treatment.outcomes.map((outcome, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors print:hover:bg-transparent">
                    <td className="px-4 py-3 font-medium text-gray-800">{outcome.parameter}</td>
                    <td className="px-4 py-3 text-gray-700">{outcome.result}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono px-2 py-1 rounded bg-gray-100 print:bg-transparent print:p-0" style={{ color: treatment.color }}>
                        {outcome.pValue}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'protocol') {
    return (
      <div className="space-y-5 animate-fade-in print:animate-none">
        <h3 className="text-2xl font-bold text-gray-900 print:text-xl">Treatment Protocol</h3>
        {Object.entries(treatment.protocol)
          .filter(([key]) => key.startsWith('phase'))
          .map(([key, phase], idx) => {
             // We need to cast phase because TypeScript doesn't know it is ProtocolPhase
             const p = phase as any; 
             if(!p) return null;

             return (
            <div 
              key={key} 
              className="rounded-lg border-l-4 border-gray-200 bg-gray-50 p-5 hover:shadow-md transition-shadow print:shadow-none print:bg-white print:border-gray-300 print:border-l-4" 
              style={{ borderColor: treatment.color }}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm print:shadow-none" 
                  style={{ backgroundColor: treatment.color }}
                >
                  {idx + 1}
                </div>
                <h4 className="text-lg font-semibold text-gray-900">{p.name}</h4>
              </div>
              
              {p.duration && (
                <div className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Duration: {p.duration}</div>
              )}
              
              {p.pH && (
                <div className="mt-1 text-xs text-gray-600">pH: {p.pH}</div>
              )}
              
              {p.components && (
                <div className="mt-3 space-y-2 pl-2 border-l-2 border-gray-200 ml-4">
                  {p.components.map((component: string, cidx: number) => (
                    <div key={cidx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="font-bold" style={{ color: treatment.color }}>•</span>
                      <span>{component}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {p.wavelength && (
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 print:grid-cols-4">
                  <div className="rounded border border-gray-200 bg-white p-3 shadow-sm print:shadow-none">
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Wavelength</div>
                    <div className="mt-1 font-semibold text-gray-900 text-sm">{p.wavelength}</div>
                  </div>
                  {p.duration && (
                    <div className="rounded border border-gray-200 bg-white p-3 shadow-sm print:shadow-none">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Duration</div>
                      <div className="mt-1 font-semibold text-gray-900 text-sm">{p.duration}</div>
                    </div>
                  )}
                  {p.frequency && (
                    <div className="rounded border border-gray-200 bg-white p-3 shadow-sm print:shadow-none">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Frequency</div>
                      <div className="mt-1 font-semibold text-gray-900 text-sm">{p.frequency}</div>
                    </div>
                  )}
                  {p.energy && (
                    <div className="rounded border border-gray-200 bg-white p-3 shadow-sm print:shadow-none">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Energy</div>
                      <div className="mt-1 font-semibold text-gray-900 text-sm">{p.energy}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )})}
        
        {treatment.protocol.homeCare && (
          <div 
            className="rounded-lg border-l-4 border-gray-200 bg-gray-50 p-5 mt-6 print:bg-white print:border-gray-300" 
            style={{ borderColor: treatment.color }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm print:shadow-none" 
                style={{ backgroundColor: treatment.color }}
              >
                <span role="img" aria-label="home">🏠</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">
                {treatment.protocol.homeCare.name}
              </h4>
            </div>
            <div className="mt-3 space-y-2 pl-2 border-l-2 border-gray-200 ml-4">
              {treatment.protocol.homeCare.products.map((product, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="font-bold" style={{ color: treatment.color }}>•</span>
                  <span>{product}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'evidence' && treatment.evidenceBase) {
    return (
      <div className="space-y-5 animate-fade-in print:animate-none">
        <h3 className="text-2xl font-bold text-gray-900 print:text-xl">Scientific Evidence Base</h3>
        {Object.entries(treatment.evidenceBase).map(([category, evidence]) => (
          <div key={category} className="rounded-lg border border-gray-200 bg-gray-50 p-5 print:bg-white print:border-gray-300">
            <h4 className="font-semibold text-gray-900 mb-3">{category}</h4>
            <div className="space-y-2">
              {evidence.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="font-bold mt-1" style={{ color: treatment.color }}>✓</span>
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeTab === 'mechanism' && treatment.mechanismOfAction) {
    return (
      <div className="space-y-5 animate-fade-in print:animate-none">
        <h3 className="text-2xl font-bold text-gray-900 print:text-xl">Mechanism of Action</h3>
        <div className="grid gap-4">
        {Object.entries(treatment.mechanismOfAction).map(([key, description]) => (
          <div 
            key={key} 
            className="rounded-lg border-l-4 border-gray-200 bg-gray-50 p-5 hover:bg-white hover:shadow-md transition-all print:bg-white print:shadow-none print:border-gray-300" 
            style={{ borderColor: treatment.color }}
          >
            <h4 className="font-semibold text-gray-900 capitalize text-lg">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{description}</p>
          </div>
        ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'conclusions' && treatment.conclusions) {
    return (
      <div className="space-y-5 animate-fade-in print:animate-none">
        <h3 className="text-2xl font-bold text-gray-900 print:text-xl">Clinical Conclusions</h3>
        <div className="space-y-4">
          {treatment.conclusions.map((conclusion, idx) => (
            <div 
              key={idx} 
              className="rounded-lg border-l-4 border-gray-100 bg-white shadow-sm p-5 flex gap-4 hover:shadow-md transition-all print:shadow-none print:border-gray-300"
              style={{ borderLeftColor: treatment.color }}
            >
               <div 
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" 
                  style={{ backgroundColor: treatment.color }}
                >
                  {idx + 1}
                </div>
               <p className="text-sm leading-relaxed text-gray-700 pt-1">{conclusion}</p>
            </div>
          ))}
        </div>
        
        {treatment.safetyProfile && (
          <div className="mt-8">
            <h4 className="font-semibold text-gray-900 mb-4 text-xl">Safety Profile</h4>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {Object.entries(treatment.safetyProfile).map(([key, value]) => (
                <div key={key} className="rounded-lg border border-gray-200 bg-gray-50 p-4 print:bg-white print:border-gray-300">
                  <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                  <div className="text-sm text-gray-900">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 mt-6 print:bg-white print:border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <span className="text-xl">📚</span> Publication Reference
          </h4>
          <p className="text-xs text-blue-800 leading-relaxed font-mono print:text-black">
            Rivera Z, Rivera I, Lugo DA, Hagel I, Ollarves V. "Photobiodynamic therapy: a new 
            alternative for the treatment of Melasma." <em>Aesthetic Medicine</em> 2024; 
            Vol. 10, N. 3: e2024022. DOI: 10.57662/am.v10i3.15086
          </p>
        </div>
      </div>
    );
  }

  return null;
});

TabContent.displayName = 'TabContent';

export default TabContent;