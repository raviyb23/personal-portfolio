import HeroSectionActions from "../../../sections/Home/HeroSectionActions/HeroSectionActions";

function FooterCTA() {
    return (
        <div className="flex flex-col items-center gap-5 lg:items-start">
            <h2 className="text-center text-[22px] font-semibold leading-[26px] text-gray lg:text-left">
                Interested in working together<span className="text-lavender">?</span>
            </h2>
            <HeroSectionActions />
        </div>
    );
}

export default FooterCTA;