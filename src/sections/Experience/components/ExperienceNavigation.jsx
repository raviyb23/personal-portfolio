import {
    FiArrowLeftCircle,
    FiArrowRightCircle,
} from 'react-icons/fi';

// Mobile-only controls. End states prevent navigation outside the experience list.
function ExperienceNavigation({ canNavigatePrevious, canNavigateNext, onNavigate }) {
    return (
        <div className="flex justify-end gap-4 lg:hidden">
            {canNavigatePrevious && (
                <button
                    type="button"
                    onClick={() => onNavigate(-1)}
                    aria-label="Previous experience"
                    className="flex size-[30px] cursor-pointer items-center justify-center rounded-full text-black-soft transition-all duration-300 hover:scale-105 hover:border-lavender hover:text-lavender"
                >
                    <FiArrowLeftCircle
                        aria-hidden="true"
                        className="size-full"
                    />
                </button>
            )}

            {canNavigateNext && (
                <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    aria-label="Next experience"
                    className="flex size-[30px] cursor-pointer items-center justify-center rounded-full text-black-soft transition-all duration-300 hover:scale-105 hover:border-lavender hover:text-lavender"
                >
                    <FiArrowRightCircle
                        aria-hidden="true"
                        className="size-full"
                    />
                </button>
            )}
        </div>
    );
}

export default ExperienceNavigation;
