
import { portfolioRepository } from '../../data';

function MyExperience() {
    const myExperiences = portfolioRepository.experiences.listDetailed();
    return (
        <section className="experience flex flex-col gap-[60px] lg:gap-[45px]">
            <h2 className="experience-title text-[46px] font-bold leading-[55px] text-black-soft lg:text-[56px] lg:leading-[67px]" id="experience-heading">
                My Experience<span>.</span>
            </h2>

            <ol className="experience-list flex flex-col gap-0 m-0 p-0 list-none" aria-labelledby="experience-heading">
                {myExperiences.map((experience, index) => (
                    <li className="experience-item flex gap-[22px] lg:gap-[50px]" key={experience.id}>

                        <div className="experience-indicator flex flex-[0_0_30px] flex-col items-center gap-5">
                            <div className="experience-number text-[44px] font-bold leading-[52px] tracking-[-0.5px] lg:text-[64px] lg:leading-[76px]">
                                {String(index + 1).padStart(2, '0')}
                            </div>

                            {index !== myExperiences.length - 1 && (
                                <div className="experience-progress relative z-0 flex min-h-[100px] w-[3px] flex-1 flex-col items-center overflow-hidden bg-white/5" aria-hidden="true">
                                    <div className="experience-progress-fill absolute inset-0 w-full origin-top scale-y-100 bg-lavender"></div>
                                </div>
                            )}
                        </div>

                        <div className="experience-content flex min-w-0 flex-1 flex-col gap-6 pb-[128px] not-last:pb-[160px]">

                            {(experience.role || experience.company) && (
                                <div className="experience-header flex flex-col justify-between gap-4">
                                    {experience.role && (
                                        <span className="experience-role text-[14px] font-semibold leading-[21px] tracking-[0.5px]">
                                            {experience.role}
                                        </span>
                                    )}

                                    {experience.company && (
                                        <div className="experience-company text-[22px] font-bold leading-[30px] lg:text-[36px] lg:leading-[50px]">
                                            {experience.company}
                                        </div>
                                    )}
                                </div>
                            )}

                            {experience.description && (
                                <div className="experience-description">
                                    <p className="m-0 text-[18px] leading-[21.6px] text-gray">{experience.description}</p>
                                </div>
                            )}

                            {experience.details && (
                                <div className="experience-details">
                                    <p className="m-0 text-[18px] leading-[21.6px] text-gray">{experience.details}</p>
                                </div>
                            )}

                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default MyExperience;
