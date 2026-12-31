import { FiCheck } from 'react-icons/fi';
import ExperienceNavigation from './ExperienceNavigation';

// Presentational component for the currently selected experience.
function ExperiencePanel({
    experience,
    canNavigatePrevious,
    canNavigateNext,
    onNavigate,
}) {
    return (
        <div role="tabpanel" className="flex flex-col gap-3 lg:min-h-0">
            <h3 className="text-[22px] font-medium leading-[26px] text-black-soft">
                {experience.role}
                <span className="text-lavender">
                    {' '}
                    @ {experience.companyName}
                </span>
            </h3>

            <p className="text-[13px] font-medium leading-[15px] text-gray">
                {experience.duration}
            </p>

            <ul className="mt-8 flex flex-col gap-5">
                {experience.descriptions.map((description) => (
                    <li
                        key={description}
                        className="flex items-start gap-3 lg:items-center"
                    >
                        <FiCheck
                            aria-hidden="true"
                            className="size-5 flex-none text-lavender lg:size-6"
                            strokeWidth={2}
                        />
                        <span className="text-[18px] leading-[21px] font-normal text-gray">
                            {description}
                        </span>
                    </li>
                ))}
            </ul>

            <ExperienceNavigation
                canNavigatePrevious={canNavigatePrevious}
                canNavigateNext={canNavigateNext}
                onNavigate={onNavigate}
            />
        </div>
    );
}

export default ExperiencePanel;
