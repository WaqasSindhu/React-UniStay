import React from 'react';

const Navbar = () => {
    return (
        <nav className='bg-stone-900 text-white rounded-t-lg sticky top-0 z-50'>
            <div className="mycontainer flex justify-between items-center px-4 py-8 h-10">
                <a className="logo font-extrabold text-white text-4xl cursor-pointer font-serif" href='/home'>
                    <span className='text-rose-600'></span>
                    <span>Uni</span>
                    <span className='text-rose-600'>Stay</span>
                </a>
                <div className="flex items-center"> {/* Use flex to align ul and button in a row */}
                    <ul className="flex gap-4"> {/* Use flex to align list items horizontally */}
                        <li>
                            <a className='hover:font-bold' href='/home'>Home</a>
                        </li>
                        <li>
                            <a className='hover:font-bold' href='#'>About</a>
                        </li>
                        <li>
                            <a className='hover:font-bold' href='#'>Contact</a>
                        </li>
                    </ul>
                    <button className='ml-4 rounded-full ring-white ring-1'> {/* Add margin-left for spacing */}
                        <img className='w-10 rounded-full' src="/ProfilePicture.jpg" alt="Profile Picture logo" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;