
import React from 'react';
import { MOCK_GUESTS } from '../constants';
import { Search, Filter, Mail, Phone, Calendar, History } from 'lucide-react';

const GuestProfile: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Guest Profiles</h2>
          <p className="text-gray-500 mt-1">Manage luxury experiences for checked-in residents</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Room or Guest name..."
              className="bg-white border-none rounded-2xl py-3 pl-12 pr-6 text-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-[#0A2647] transition-all outline-none w-72 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-[#0A2647] transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {MOCK_GUESTS.map((guest) => (
          <div key={guest.id} className="glass-card rounded-3xl p-8 flex gap-8 group hover:shadow-2xl transition-all border-transparent hover:border-gray-100">
            <div className="w-32 h-32 rounded-3xl bg-gray-100 overflow-hidden shrink-0 relative">
              <img 
                src={`https://picsum.photos/seed/${guest.id}/400/400`} 
                alt={guest.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="flex-1 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{guest.name}</h3>
                  <p className="text-sm font-medium text-gray-400 mt-1">Room {guest.roomNumber}</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  guest.status === 'VIP' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                }`}>
                  {guest.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-gray-500">
                  <History size={16} />
                  <span className="text-xs font-medium">Last visit: {guest.lastVisit}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <Calendar size={16} />
                  <span className="text-xs font-medium">Checked-in: May 12</span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Preferences</p>
                <div className="flex flex-wrap gap-2">
                  {guest.preferences.map((pref, i) => (
                    <span key={i} className="text-[10px] font-bold bg-gray-50 text-gray-600 px-3 py-1 rounded-full border border-gray-100">
                      {pref}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button className="flex-1 py-2 bg-[#0A2647] text-white text-xs font-bold rounded-xl hover:scale-[1.02] transition-transform shadow-lg shadow-[#0A2647]/10">
                  View Full History
                </button>
                <button className="p-2 border border-gray-100 rounded-xl text-gray-400 hover:text-blue-600 transition-colors">
                  <Mail size={18} />
                </button>
                <button className="p-2 border border-gray-100 rounded-xl text-gray-400 hover:text-green-600 transition-colors">
                  <Phone size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuestProfile;
