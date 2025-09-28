import React, { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { FaCamera } from 'react-icons/fa';

const UniversityDetail = () => {
    const { universityName, universityDescription } = useParams();
    const { state: university } = useLocation();
    const [image, setImage] = useState(university?.picture || '');

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
        }
    };

    return (
        <div className="min-h-screen bg-pink-50 flex justify-center">
            <div className="max-w-4xl w-full bg-white shadow-xl rounded-md overflow-hidden transform transition duration-300 hover:shadow-2xl">
                {/* University Banner */}
                <div className="relative h-64 w-full overflow-hidden rounded-t-3xl">
                    {image ? (
                        <img 
                            src={image} 
                            alt={decodeURIComponent(universityName)} 
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-r from-pink-400 to-purple-500 flex items-center justify-center text-white text-4xl font-extrabold">
                            {decodeURIComponent(universityName)}
                        </div>
                    )}
                    {/* Image Change Icon */}
                    <label className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-md cursor-pointer hover:bg-gray-100 transition">
                        <FaCamera className="text-gray-700 text-xl" />
                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                </div>

                {/* University Information */}
                <div className="p-8 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                        {decodeURIComponent(universityName)}
                    </h1>
                    <p className="text-md text-gray-600 italic mb-4">
                        {decodeURIComponent(universityDescription)}
                    </p>
                    <div className="flex justify-center space-x-4">
                        <span className="bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">Top Rated</span>
                        <span className="bg-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-medium">Highly Recommended</span>
                    </div>
                </div>

                {/* Additional Information */}
                <div className="px-8 pb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-pink-100 p-6 rounded-xl shadow-sm text-center">
                        <h3 className="text-xl font-semibold text-pink-800">Location</h3>
                        <p className="text-gray-700 mt-2">Cambridge, MA (Example)</p>
                    </div>
                    <div className="bg-purple-100 p-6 rounded-xl shadow-sm text-center">
                        <h3 className="text-xl font-semibold text-purple-800">Established</h3>
                        <p className="text-gray-700 mt-2">1636 (Example)</p>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-pink-400 to-purple-500 px-8 py-6 border-t flex justify-center rounded-b-3xl">
                    <button className="bg-white text-pink-600 font-semibold py-3 px-8 rounded-full shadow-md transition duration-300 transform hover:scale-105 hover:bg-pink-100">
                        Contact University
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UniversityDetail;
