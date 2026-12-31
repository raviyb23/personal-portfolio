import { cn } from '../../lib/utils';

function SectionHeading({ children, className, id, as: Component = 'h2' }) {
    return (
        <Component
            id={id}
            className={cn(
                'text-[46px] font-bold leading-[55px] lg:text-[56px] lg:leading-[67px]',
                className
            )}
        >
            {children}
        </Component>
    );
}

export default SectionHeading;
