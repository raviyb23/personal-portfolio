

function AboutIntro() {
    return (
        <section className="about-overview flex flex-col gap-6 pt-[100px]">
            <div className="about-overview-header">
                <h2 className="about-overview-heading text-[58px] font-bold leading-[58px] tracking-[-2.32px] text-black-soft lg:text-[90px] lg:leading-[90px] lg:tracking-[-3.6px]">
                    About me<span>.</span>
                </h2>
            </div>

            <div className="about-overview-body border-l-[10px] border-lavender">
                <p className="about-overview-text pl-[10px] text-[18px] leading-[21px] tracking-[-0.5px] text-gray lg:pl-[22px] lg:text-[24px] lg:leading-7">
                    Building engaging and user-friendly web experiences is what I love
                    doing. I enjoy turning ideas into functional digital solutions and
                    continuously challenging myself to grow as a developer.
                </p>
            </div>
        </section>
    );
}

export default AboutIntro;
