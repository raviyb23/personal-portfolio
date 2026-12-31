import { cn } from '../../lib/utils';

function SocialLink({ href, label, icon, className }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
                'inline-flex min-h-11 min-w-11 items-center justify-center text-[22px] text-gray transition-colors duration-[160ms] hover:text-lavender focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary-light',
                className
            )}
        >
            {icon}
        </a>
    );
}

export default SocialLink;
