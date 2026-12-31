import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
    'inline-flex items-center justify-center rounded-[8px] border border-transparent px-5 py-[10px] text-sm font-semibold leading-[18px] transition-[background-color,border-color,color] duration-[160ms] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary-light',
    {
        variants: {
            variant: {
                primary: 'border-primary bg-primary text-white hover:border-primary-hover hover:bg-primary-hover',
                secondary: 'border-black bg-white text-black hover:border-black hover:bg-black hover:text-white'
            }
        },
        defaultVariants: {
            variant: 'primary'
        }
    }
);

function Button({ variant, className, as: Component = 'button', ...props }) {
    return (
        <Component
            className={cn(buttonVariants({ variant }), className)}
            {...props}
        />
    );
}

export default Button;
