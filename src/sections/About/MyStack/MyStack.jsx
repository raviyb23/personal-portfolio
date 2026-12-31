
import { FiStar } from 'react-icons/fi';
import { portfolioRepository } from '../../../data';

function MyStack() {
    const stackItems = portfolioRepository.stack.list();

    return (
        <section className="my-stack">
            <div className="my-stack-content relative flex w-full flex-col items-start justify-center gap-[15px] overflow-visible">
                <h4 className="my-stack-title m-0 text-[20px] leading-6 font-bold lg:text-[24px] lg:leading-[33px]">
                    My Stack.
                </h4>

                {Array.isArray(stackItems) && stackItems.length > 0 && (
                    <div className="my-stack-marquees flex w-full flex-col gap-6 overflow-hidden rounded-[20px] bg-neutral-b8 py-10">
                        {stackItems.map((item) => (
                            item && Array.isArray(item.skills) && item.skills.length > 0 && (
                                <marquee
                                    key={item.id}
                                    className="my-stack-marquee"
                                    direction={item.direction || 'left'}
                                    scrollamount="4"
                                >
                                    <ul className="my-stack-list flex gap-3">
                                        {item.skills.map((skill, index) => (
                                            skill && (
                                                <li
                                                    className="my-stack-item flex h-10 items-center gap-2.5"
                                                    key={`${item.id}-${index}`}
                                                >
                                                    <div className="my-stack-icon leading-0">
                                                        <FiStar
                                                            size={24}
                                                            color="#8000ff"
                                                            aria-hidden="true"
                                                        />
                                                    </div>

                                                    <div className="my-stack-label rounded-[12px] bg-black p-3 text-[18px] font-light leading-[22px] text-neutral-e6">
                                                        {skill}
                                                    </div>
                                                </li>
                                            )
                                        ))}
                                    </ul>
                                </marquee>
                            )
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default MyStack;
