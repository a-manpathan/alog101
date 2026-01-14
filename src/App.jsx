import React, { useState } from 'react';

// Reusable Input Card Component
const InputCard = ({ title, data, onChange, active, onToggle }) => {
  const fields = ['Profit 1', 'Profit 2', 'Profit 3', 'Stop Loss'];

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-700 text-lg">{title}</h3>
        {/* Toggle Switch */}
        <div 
          onClick={onToggle}
          className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${active ? 'bg-blue-600' : 'bg-gray-300'}`}
        >
          <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${active ? 'translate-x-6' : ''}`} />
        </div>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field} className="flex items-center justify-between gap-2">
            <span className="text-sm text-gray-500 font-medium whitespace-nowrap">{field} %</span>
            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-gray-50 w-full max-w-[120px]">
              <input
                type="number"
                value={data[field]}
                onChange={(e) => onChange(title, field, e.target.value)}
                className="w-full p-2 text-right bg-transparent outline-none text-sm text-gray-800"
              />
              <span className="px-2 py-2 bg-gray-100 text-gray-400 border-l text-xs">%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function ZerodhaDashboard() {
  const [activeTab, setActiveTab] = useState('SLTP');
  const [showSaved, setShowSaved] = useState(false);
  const [formData, setFormData] = useState({
    Spot: { 'Profit 1': 1.25, 'Profit 2': 8, 'Profit 3': 12, 'Stop Loss': 12, active: true },
    Futures: { 'Profit 1': 5.25, 'Profit 2': 10, 'Profit 3': 15, 'Stop Loss': 10, active: true },
    Options: { 'Profit 1': 7.5, 'Profit 2': 17.5, 'Profit 3': 27.5, 'Stop Loss': 30, active: true },
    'MT Copy': { 'Profit 1': 5.25, 'Profit 2': 5.25, 'Profit 3': 5.25, 'Stop Loss': 5.25, active: false },
  });

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleToggle = (section) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], active: !prev[section].active }
    }));
  };

  const handleSave = () => {
    console.log("Saved Data:", formData);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-50 font-sans overflow-x-hidden">
      
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-4 shrink-0 hidden md:block">
        <div className="text-gray-400 text-[10px] font-bold mb-4 uppercase tracking-wider">Monitor</div>
        <nav className="space-y-1">
          <div className="flex items-center space-x-3 p-2 bg-blue-50 text-blue-600 rounded-lg font-semibold cursor-pointer">
            <span className="text-lg">🏠</span> <span className="text-sm">Main</span>
          </div>
          <div className="flex items-center space-x-3 p-2 text-gray-500 hover:bg-gray-50 rounded-lg cursor-pointer">
            <span className="text-lg">🕒</span> <span className="text-sm">History</span>
          </div>
        </nav>
        <div className="text-gray-400 text-[10px] font-bold mt-8 mb-4 uppercase tracking-wider">Info</div>
        <div className="flex items-center space-x-3 p-2 text-gray-500 hover:bg-gray-50 rounded-lg cursor-pointer">
          <span className="text-lg">📋</span> <span className="text-sm">Logs</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8 w-full max-w-full overflow-x-hidden">
        <h1 className="text-center text-xl md:text-2xl font-bold mb-8 text-gray-800">Zerodha TPSL and MT Copy Bot</h1>

        {/* Inputs Section */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 mb-6 w-full">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">Inputs</h2>
            <p className="text-gray-400 text-xs">Inputs for spot, futures and options</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {Object.keys(formData).map((key) => (
              <InputCard 
                key={key} 
                title={key} 
                data={formData[key]} 
                active={formData[key].active}
                onToggle={() => handleToggle(key)}
                onChange={handleInputChange} 
              />
            ))}
          </div>

          <div className="flex justify-center items-center gap-3 mt-10">
            <button 
              onClick={handleSave}
              className="bg-black text-white px-12 py-2.5 rounded-lg font-semibold hover:bg-gray-800 active:scale-95 transition-all shadow-md"
            >
              Save
            </button>
            {showSaved && <span className="text-green-600 font-semibold">Saved</span>}
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-gray-200/50 p-1 rounded-lg mb-6 w-full max-w-full">
          <button 
            onClick={() => setActiveTab('SLTP')}
            className={`flex-1 py-2 font-bold rounded-md transition-all border ${activeTab === 'SLTP' ? 'bg-white text-black shadow-sm border-white' : 'bg-gray-300 text-gray-600 border-gray-300'}`}
          >
            SLTP Trades
          </button>
          <button 
            onClick={() => setActiveTab('MT')}
            className={`flex-1 py-2 font-bold rounded-md transition-all border ${activeTab === 'MT' ? 'bg-white text-black shadow-sm border-white' : 'bg-gray-300 text-gray-600 border-gray-300'}`}
          >
            MT Copy Trades
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 w-full">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800">{activeTab === 'SLTP' ? 'SLTP Trades' : 'MT Copy Trades'}</h2>
            <p className="text-gray-400 text-xs">{activeTab === 'SLTP' ? 'Trades and status of orders' : 'Detected trade signals'}</p>
          </div>
          
          <div className="overflow-x-auto">
            {activeTab === 'SLTP' ? (
              /* SLTP Table View */
              <table className="w-full text-left min-w-[1000px]">
                <thead>
                  <tr className="text-gray-800 font-bold border-b border-gray-100 text-sm">
                    <th className="pb-4 px-2">Symbol</th>
                    <th className="pb-4 px-2">InstrType</th>
                    <th className="pb-4 px-2">Position</th>
                    <th className="pb-4 text-center border-x border-gray-100" colSpan="2">Entry</th>
                    <th className="pb-4 text-center border-x border-gray-100" colSpan="2">Profit 1</th>
                    <th className="pb-4 text-center border-x border-gray-100" colSpan="2">Profit 2</th>
                    <th className="pb-4 text-center border-x border-gray-100" colSpan="2">Profit 3</th>
                    <th className="pb-4 text-center">Stop Loss</th>
                  </tr>
                  <tr className="text-[10px] text-gray-400 border-b border-gray-50 uppercase text-center">
                    <th></th><th></th><th></th>
                    <th className="py-2 border-l">Qty</th><th className="py-2 border-r">AvgPrice</th>
                    <th className="py-2">Price</th><th className="py-2 border-r">Status</th>
                    <th className="py-2">Price</th><th className="py-2 border-r">Status</th>
                    <th className="py-2">Price</th><th className="py-2 border-r">Status</th>
                    <th className="py-2">Price</th><th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td colSpan="13" className="text-center py-16 text-gray-400 text-sm italic">No copy trades yet.</td></tr>
                </tbody>
              </table>
            ) : (
              /* MT Copy Table View - Exactly as in your image */
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="text-gray-800 font-bold border-b border-gray-100 text-sm">
                    <th className="pb-4 px-2 text-center">Timestamp</th>
                    <th className="pb-4 px-2 text-center">Symbol</th>
                    <th className="pb-4 px-2 text-center">OrderAction</th>
                    <th className="pb-4 px-2 text-center">OrderType</th>
                    <th className="pb-4 px-2 text-center">OrderPrice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td colSpan="5" className="text-center py-16 text-gray-400 text-sm italic">No copy trades yet.</td></tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}