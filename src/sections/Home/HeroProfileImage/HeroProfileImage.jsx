import imgSrc from '../../../assets/images/portfolio-profile-black-white.jpg';

function HeroProfileImage() {
    return (
        <div className="flex-1 px-[50px] lg:flex-[0_1_72%] lg:px-0">
            <div className="rounded-full border border-lavender-soft p-[30px] lg:p-10">
                <img src={imgSrc} alt="Ravi YB profile" className="aspect-square w-full rounded-full" />
            </div>
        </div>
    );
}

export default HeroProfileImage;
