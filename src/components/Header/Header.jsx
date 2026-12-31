import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { NavLink } from 'react-router';
import Navbar from './Navbar';
import { cn } from '../../lib/utils';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <div className="flex justify-between py-[10px]">
                <div>
                    <p className="text-[16px] font-bold leading-[19px]">
                        <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                            Ravi YB<span className="text-lavender">.</span>
                        </NavLink>
                    </p>
                </div>

                <div className="hidden lg:flex">
                    <Navbar direction="row" setIsMenuOpen={setIsMenuOpen} />
                </div>

                <div className="flex items-center lg:hidden">
                    <button
                        className="inline-flex items-center justify-center border-0 bg-transparent"
                        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>

            <div
                id="mobile-navigation"
                className={cn(
                    'flex-col gap-1.25 py-4 lg:hidden',
                    isMenuOpen ? 'flex' : 'hidden'
                )}
            >
                <Navbar direction="column" setIsMenuOpen={setIsMenuOpen} />
            </div>
        </>
    );
}

export default Header;