import { NavLink } from 'react-router';
import { cn } from '../../lib/utils';

function Navbar({ setIsMenuOpen, direction = 'column' }) {
    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/projects', label: 'Projects' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' }
    ];

    return (
        <nav className={cn(
            'flex h-min w-min flex-none flex-nowrap justify-center overflow-visible p-0',
            direction === 'row' ? 'flex-row gap-6' : 'flex-col items-start gap-6'
        )}>
            {navLinks.map((link) => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) => cn(
                        'text-[18px] font-semibold leading-9 tracking-[-0.18px] text-gray transition-colors duration-[160ms] hover:text-lavender',
                        isActive && 'text-lavender'
                    )}
                    onClick={() => setIsMenuOpen?.(false)}
                >
                    {link.label}
                </NavLink>
            ))}
        </nav>
    );
}

export default Navbar;