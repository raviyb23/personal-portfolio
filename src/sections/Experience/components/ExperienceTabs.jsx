// Desktop-only company tabs. Each tab selects an experience in the parent state.
function ExperienceTabs({ experiences, selectedId, onSelect }) {
    return (
        <div
            className="hidden lg:block"
            role="tablist"
            aria-label="Experience companies"
        >
            {experiences.map((experience) => {
                const isSelected = selectedId === experience.id;

                return (
                    <button
                        key={experience.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => onSelect(experience.id)}
                        className="relative z-1 flex h-[55px] w-full flex-none cursor-pointer flex-row flex-nowrap items-center justify-start gap-10 overflow-visible p-0"
                    >
                        <div
                            aria-hidden="true"
                            className={`relative h-full w-[3px] flex-none overflow-visible border-l-3 ${
                                isSelected
                                    ? 'border-l-[#6e06f2]'
                                    : 'border-l-black'
                            }`}
                        />

                        <div
                            className={`block w-full text-left text-[22px] font-medium leading-[1.2] transition-colors ${
                                isSelected ? 'text-lavender' : ''
                            }`}
                        >
                            {experience.companyName}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}

export default ExperienceTabs;
