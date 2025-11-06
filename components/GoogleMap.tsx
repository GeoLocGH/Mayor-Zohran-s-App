import React, { useState } from 'react';
import { XIcon } from './icons/XIcon';

interface GoogleMapProps {
    onConfirm: (data: {
        location: { lat: number; lng: number };
        info: { name: string; district: string; contact: string };
    }) => void;
    onClose: () => void;
    initialLocation: { lat: number; lng: number } | null;
    initialInfo: { name: string; district: string; contact: string } | null;
}

export const GoogleMap: React.FC<GoogleMapProps> = ({ onConfirm, onClose, initialLocation, initialInfo }) => {
    const [latInput, setLatInput] = useState(initialLocation ? initialLocation.lat.toString() : '');
    const [lngInput, setLngInput] = useState(initialLocation ? initialLocation.lng.toString() : '');
    const [nameInput, setNameInput] = useState(initialInfo ? initialInfo.name : '');
    const [districtInput, setDistrictInput] = useState(initialInfo ? initialInfo.district : '');
    const [contactInput, setContactInput] = useState(initialInfo ? initialInfo.contact : '');
    const [error, setError] = useState<string | null>(null);

    const handleConfirm = () => {
        const lat = parseFloat(latInput);
        const lng = parseFloat(lngInput);

        if (nameInput.trim() === '') {
            setError("Reporter's name is required.");
            return;
        }
        if (districtInput.trim() === '') {
            setError("District is required.");
            return;
        }
        if (latInput.trim() === '' || lngInput.trim() === '') {
            setError('Please enter latitude and longitude.');
            return;
        }
        if (isNaN(lat) || isNaN(lng)) {
            setError('Please enter valid numeric latitude and longitude.');
            return;
        }
        if (lat < -90 || lat > 90) {
            setError('Latitude must be between -90 and 90.');
            return;
        }
        if (lng < -180 || lng > 180) {
            setError('Longitude must be between -180 and 180.');
            return;
        }
        setError(null);

        onConfirm({
            location: { lat, lng },
            info: {
                name: nameInput.trim(),
                district: districtInput.trim(),
                contact: contactInput.trim()
            }
        });
        onClose();
    };


    return (
        <div
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in"
            aria-modal="true"
            role="dialog"
        >
            <div className="bg-slate-800 rounded-lg shadow-xl w-full max-w-md border border-slate-700 transform transition-all animate-slide-up flex flex-col">
                <header className="p-4 flex justify-between items-center border-b border-slate-700">
                    <h3 className="text-xl font-semibold text-white">Provide Report Details</h3>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-full text-slate-400 hover:bg-slate-700 transition-colors"
                        aria-label="Close"
                    >
                        <XIcon className="w-6 h-6" />
                    </button>
                </header>

                <main className="p-6 space-y-4">
                    <div>
                        <label htmlFor="reporterName" className="block text-sm font-medium text-slate-300 mb-1">Reporter's Name <span className="text-red-400">*</span></label>
                        <input
                            id="reporterName"
                            type="text"
                            value={nameInput}
                            onChange={(e) => { setNameInput(e.target.value); setError(null); }}
                            placeholder="e.g., Jane Doe"
                            aria-label="Reporter's Name"
                            className="w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="district" className="block text-sm font-medium text-slate-300 mb-1">District <span className="text-red-400">*</span></label>
                        <input
                            id="district"
                            type="text"
                            value={districtInput}
                            onChange={(e) => { setDistrictInput(e.target.value); setError(null); }}
                            placeholder="e.g., Manhattan Community District 5"
                            aria-label="District"
                            className="w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition text-sm"
                        />
                    </div>
                     <div>
                        <label htmlFor="contact" className="block text-sm font-medium text-slate-300 mb-1">Email / Phone Number <span className="text-slate-500">(Optional)</span></label>
                        <input
                            id="contact"
                            type="text"
                            value={contactInput}
                            onChange={(e) => { setContactInput(e.target.value); setError(null); }}
                            placeholder="For follow-up questions"
                            aria-label="Email or Phone Number"
                            className="w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition text-sm"
                        />
                    </div>

                    <div className="border-t border-slate-700 my-4"></div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="latitude" className="block text-sm font-medium text-slate-300 mb-1">Latitude <span className="text-red-400">*</span></label>
                            <input
                                id="latitude"
                                type="number"
                                step="0.000001"
                                value={latInput}
                                onChange={(e) => { setLatInput(e.target.value); setError(null); }}
                                placeholder="e.g., 40.7128"
                                aria-label="Latitude"
                                className="w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition text-sm"
                            />
                        </div>
                        <div>
                            <label htmlFor="longitude" className="block text-sm font-medium text-slate-300 mb-1">Longitude <span className="text-red-400">*</span></label>
                            <input
                                id="longitude"
                                type="number"
                                step="0.000001"
                                value={lngInput}
                                onChange={(e) => { setLngInput(e.target.value); setError(null); }}
                                placeholder="e.g., -74.0060"
                                aria-label="Longitude"
                                className="w-full bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition text-sm"
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
                </main>

                <footer className="bg-slate-800/50 border-t border-slate-700 px-6 py-4 rounded-b-lg flex justify-end items-center gap-4">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-slate-600 text-white text-sm font-semibold rounded-md hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="px-6 py-2 bg-orange-500 text-white text-sm font-semibold rounded-md hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-orange-500"
                    >
                        Confirm Details
                    </button>
                </footer>
            </div>
        </div>
    );
};