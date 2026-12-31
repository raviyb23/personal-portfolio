import HeroSectionActions from '../HeroSectionActions/HeroSectionActions';
import HeroProfileImage from '../HeroProfileImage/HeroProfileImage';

function HeroSection() {
    return (
        <section className="flex flex-col items-center gap-[70px] pt-[80px] lg:flex-row lg:gap-[200px]">
            <div className="flex flex-1 flex-col gap-6">
                <div className="flex h-min w-full flex-col gap-1 overflow-hidden">
                    <p className="text-[24px] font-normal leading-7 tracking-[-2px] text-gray">Hey, I'm Ravi 👋🏻</p>
                    <h2 className="text-[58px] font-bold leading-[58px] tracking-[-2px] text-black-muted lg:w-[650px] lg:text-[90px] lg:leading-[90px] lg:tracking-[-3px]">
                        <span className="text-lavender">SFCC</span> Developer
                    </h2>
                </div>
                <p className="text-[18px] font-normal leading-[21px] text-gray lg:text-[24px] lg:leading-7">
                    I'm a Software Developer specializing in e-commerce development with hands-on experience in Salesforce Commerce Cloud (SFCC). I work with JavaScript, jQuery, HTML, SCSS, and SFRA to build and enhance responsive, user-friendly storefronts. I'm also expanding my frontend development skills with ReactJS and continuously exploring modern web technologies to create better digital experiences.
                </p>
                <HeroSectionActions />
            </div>
            <HeroProfileImage />
        </section>
    );
}

export default HeroSection;