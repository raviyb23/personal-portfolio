import HeroProfileImage from "../Home/HeroProfileImage/HeroProfileImage";
import GetInTouch from "./GetInTouch/GetInTouch";


function Contact() {
    return (
        <div className="contact-section flex flex-col gap-20 lg:flex-row lg:items-center lg:gap-[250px] py-[75px_100px]">
            <GetInTouch />
            <HeroProfileImage />
        </div>
    );
}

export default Contact;