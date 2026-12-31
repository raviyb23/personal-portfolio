import { portfolioRepository } from '../../data';

function Skills() {
    const skills = portfolioRepository.skills.list();

    return (
        <section className="skills-section flex flex-col gap-6 pb-[125px]">
            <div className="skills-heading">
                <h2 className="skills-title text-[46px] font-bold leading-[55px] text-black-soft lg:text-[56px] lg:leading-[67px]">
                    Skills<span>.</span>
                </h2>
            </div>

            <div className="skills-container flex flex-col gap-[60px] lg:flex-row lg:gap-2.5">
                {skills.map((skill, index) => (
                    <div className="skills-category flex flex-1 flex-col gap-5" key={index}>
                        <h4 className="skills-category-title text-[20px] leading-6 font-bold text-black-muted lg:text-[24px] lg:leading-[33px]">
                            {skill.category}
                        </h4>

                        <div className="skills-list flex flex-col gap-2">
                            {skill.items.map((item, itemIndex) => (
                                <p className="skills-item text-[18px] leading-[21px] text-gray" key={itemIndex}>
                                    {item}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;