
function ProjectsIntro() {
    return (
        <div className="projects-intro flex flex-col gap-5 py-[25px] pb-[55px] lg:py-[100px] lg:pb-[75px]">
            <div className="projects-intro-heading">
                <h2 className="projects-intro-title text-[58px] leading-[58px] tracking-[-2.32px] font-bold lg:text-[90px] lg:leading-[90px] lg:tracking-[-3.6px]">
                    My <span>Best</span> Creations
                </h2>
            </div>

            <div className="projects-intro-description-wrapper relative flex h-auto flex-[0_0_auto] break-words whitespace-pre-wrap">
                <p className="projects-intro-description text-[16px] leading-[19px] text-gray lg:w-[60%] lg:text-[24px] lg:leading-7">
                    Building Engaging eCommerce Experiences Through
                    Creative Design and Development
                </p>
            </div>
        </div>
    );
}

export default ProjectsIntro;