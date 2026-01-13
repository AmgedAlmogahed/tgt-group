import React from 'react';
import { useContent } from '../ContentContext';
import logo from '../tgt.png';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const UnderConstruction: React.FC = () => {
    const { content } = useContent();

    return (
        <div className="min-h-screen bg-[#11224E] flex flex-col items-center justify-center text-white px-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#F87B1B] blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#CBD99B] blur-[120px]"></div>
            </div>

            <div className="z-10 text-center max-w-3xl mx-auto animate-fade-in-up">
                <img
                    src={logo}
                    alt="TGT Group"
                    className="h-72 md:h-96 mx-auto mb-10 brightness-0 invert"
                />

                <div className="inline-block px-4 py-2 bg-[#F87B1B] rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
                    Website Update
                </div>

                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    Under Construction
                </h1>

                <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
                    We are currently working hard to bring you a new and improved digital experience.
                    Our website will be back online shortly. Thank you for your patience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto bg-white/5 p-8 rounded-lg backdrop-blur-sm border border-white/10">
                    <div className="flex flex-col items-center p-4">
                        <Mail className="text-[#F87B1B] mb-3" size={32} />
                        <h3 className="font-bold uppercase tracking-wider text-sm mb-1">Email</h3>
                        <p className="text-gray-300 text-sm">info@tgt-diensten.nl</p>
                    </div>

                    <div className="flex flex-col items-center p-4">
                        <Phone className="text-[#F87B1B] mb-3" size={32} />
                        <h3 className="font-bold uppercase tracking-wider text-sm mb-1">Phone</h3>
                        <p className="text-gray-300 text-sm">+3168606118</p>
                    </div>
                </div>

                <div className="mt-12 text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} TGT Group. All rights reserved.
                </div>
            </div>
        </div>
    );
};
