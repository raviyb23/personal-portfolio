import { portfolioRepository } from '../../data';
import ExperiencePanel from './components/ExperiencePanel';
import ExperienceTabs from './components/ExperienceTabs';
import { useExperienceNavigation } from './hooks/useExperienceNavigation';

function Experience() {
    const experiences = portfolioRepository.experiences.list();
    const { activeIndex, activeItem, navigate, selectedId, selectItem } = useExperienceNavigation(experiences);

    return (
        <section className="w-full py-[125px]">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-6">
                <h2 className="text-[46px] font-bold leading-[55px] text-black-soft lg:text-[56px] lg:leading-[67px]">
                    Experience<span className="text-lavender">.</span>
                </h2>

                <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-15">
                    <ExperienceTabs
                        experiences={experiences}
                        selectedId={selectedId}
                        onSelect={selectItem}
                    />

                    {activeItem && (
                        <ExperiencePanel
                            experience={activeItem}
                            canNavigatePrevious={activeIndex > 0}
                            canNavigateNext={activeIndex < experiences.length - 1}
                            onNavigate={navigate}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}

export default Experience;
