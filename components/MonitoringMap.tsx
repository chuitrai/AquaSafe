import React from 'react';

export const MonitoringMap = ({ zones, selectedZoneId, onZoneSelect }) => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-gray-200" onClick={() => onZoneSelect(null)}>
        {/* Map Background */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6-EsTD1PzqvFtZxTiLjPkfEtxlvzdNpztqUDOoTxvje2E_bUWOKqpn5RwcwNIpKMcIiEWfSXB_3BpztQ6xfehPYeQIzLILjRAQ9pJg0Hnwt2_eaY5Wgc38F992bU3ZtLDMkCwGUbJmWzqC8LluEsEgRm9stmiiYZJU7qd1CySusqUzK1xBJK-DOjhUsf3k_GwTF4TT5ZKQtIee_wWhDYubikFiZyYAX2cKfPjybiQs65v5bTDY0JjRmlBBsRbn1fVT-92fcbG35B3")' }}
        ></div>

        {/* Zones Overlay */}
        {zones.map(zone => (
          <div
            key={zone.id}
            onClick={(e) => {
              e.stopPropagation();
              onZoneSelect(zone.id);
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20 hover:z-30 transition-all duration-300 ${selectedZoneId === zone.id ? 'z-40 scale-110' : 'hover:scale-110'}`}
            style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
          >
            {/* Ripple effect for severe zones */}
            {(zone.severity === 'critical' || zone.severity === 'high' || selectedZoneId === zone.id) && (
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full animate-ping opacity-20 ${
                zone.severity === 'critical' ? 'bg-red-600' : zone.severity === 'high' ? 'bg-orange-500' : 'bg-blue-500'
              }`}></div>
            )}

            {/* Marker Dot */}
            <div className={`relative w-4 h-4 rounded-full border-2 border-white shadow-lg transition-colors ${
              zone.severity === 'critical' ? 'bg-red-600' : 
              zone.severity === 'high' ? 'bg-orange-500' : 
              zone.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
            } ${selectedZoneId === zone.id ? 'ring-2 ring-primary ring-offset-2 scale-125' : ''}`}>
            </div>

            {/* Tooltip */}
            <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-lg shadow-xl p-2.5 text-xs pointer-events-none transition-all duration-200 origin-bottom ${
              selectedZoneId === zone.id ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible'
            }`}>
              <div className="flex items-center justify-between border-b border-gray-100 pb-1.5 mb-1.5">
                <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] uppercase ${
                  zone.severity === 'critical' ? 'bg-red-100 text-red-700' :
                  zone.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                  zone.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                }`}>{zone.severity}</span>
                <span className="text-gray-400 text-[10px]">{zone.updated}</span>
              </div>
              <p className="font-bold text-gray-800 line-clamp-2 mb-0.5">{zone.location}</p>
              <p className="text-gray-500 mb-2">{zone.district}</p>
              
              <div className="flex items-center justify-between bg-gray-50 p-1.5 rounded">
                <span className="text-gray-600">Mực nước:</span>
                <span className="font-bold text-primary text-sm">{zone.level}m</span>
              </div>
              
              {/* Triangle Arrow */}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-100/50"></div>
            </div>
          </div>
        ))}

        {/* Weather Widget - Floating Top Left */}
        <div className="absolute left-4 top-4 group z-10">
            <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition hover:bg-white text-primary ring-1 ring-black/5">
                <span className="material-symbols-outlined !text-[28px]">partly_cloudy_day</span>
            </button>
            
            {/* Expandable Panel */}
            <div className="absolute left-0 top-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 group-hover:translate-x-14 pt-0">
                <div className="flex w-72 flex-col gap-3 rounded-xl bg-white/95 p-4 text-gray-800 shadow-xl backdrop-blur-sm ring-1 ring-black/5">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="font-bold text-lg leading-tight">Quận 7, TP.HCM</p>
                            <p className="text-xs text-gray-500 mt-1">Thứ Hai, 10:00</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-gray-500 !text-[32px]">cloudy</span>
                            <p className="text-3xl font-bold text-gray-800">28°C</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs mt-1">
                        <div className="flex flex-col items-center gap-1 text-center p-2 bg-blue-50 rounded-lg">
                            <span className="material-symbols-outlined text-blue-500 !text-[18px]">water_drop</span>
                            <p className="font-medium text-gray-600">Độ ẩm</p>
                            <p className="font-bold text-gray-800">85%</p>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center p-2 bg-gray-50 rounded-lg">
                            <span className="material-symbols-outlined text-gray-500 !text-[18px]">air</span>
                            <p className="font-medium text-gray-600">Gió</p>
                            <p className="font-bold text-gray-800">15 km/h</p>
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center p-2 bg-blue-50 rounded-lg">
                            <span className="material-symbols-outlined text-blue-500 !text-[18px]">umbrella</span>
                            <p className="font-medium text-gray-600">Mưa</p>
                            <p className="font-bold text-gray-800">5 mm</p>
                        </div>
                    </div>
                    
                    <hr className="border-gray-200 my-1"/>
                    
                    <div>
                        <p className="mb-3 text-xs font-bold text-gray-700 uppercase tracking-wide">Dự báo mưa (6h tới)</p>
                        <div className="flex justify-between items-end gap-2 text-center text-[10px] text-gray-500 h-20">
                            {[
                                { time: '11:00', h: '30%', o: 'bg-blue-500/20' },
                                { time: '12:00', h: '50%', o: 'bg-blue-500/40' },
                                { time: '13:00', h: '70%', o: 'bg-blue-500/70' },
                                { time: '14:00', h: '40%', o: 'bg-blue-500/50' },
                                { time: '15:00', h: '20%', o: 'bg-blue-500/20' },
                                { time: '16:00', h: '10%', o: 'bg-blue-500/10' },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center gap-1 w-full h-full justify-end">
                                    <div className={`w-full rounded-t-sm ${item.o}`} style={{ height: item.h }}></div>
                                    <p>{item.time}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Map Controls - Top Right */}
        <div className="absolute right-4 top-4 flex flex-col items-end gap-2 z-10">
            <div className="flex flex-col rounded-lg bg-white/90 shadow-lg backdrop-blur-sm ring-1 ring-black/5 overflow-hidden">
                <button className="flex h-10 w-10 items-center justify-center hover:bg-gray-100 border-b border-gray-200">
                    <span className="material-symbols-outlined text-gray-700 !text-[20px]">add</span>
                </button>
                <button className="flex h-10 w-10 items-center justify-center hover:bg-gray-100">
                    <span className="material-symbols-outlined text-gray-700 !text-[20px]">remove</span>
                </button>
            </div>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 shadow-lg backdrop-blur-sm hover:bg-gray-100 ring-1 ring-black/5 transition-colors">
                <span className="material-symbols-outlined text-gray-700 !text-[20px]">my_location</span>
            </button>
        </div>
    </div>
  );
};