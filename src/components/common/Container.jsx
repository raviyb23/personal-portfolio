import { cn } from '../../lib/utils';

function Container({ className, ...props }) {
    return (
        <div
            className={cn('mx-auto w-full max-w-[1350px] px-5 lg:px-[25px]', className)}
            {...props}
        />
    );
}

export default Container;
