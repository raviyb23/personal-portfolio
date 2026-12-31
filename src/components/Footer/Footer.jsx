import Navbar from "../Header/Navbar";
import SocialIcons from "./FooterSocialIcons/SocialIcons";
import FooterCTA from "./FooterCTA/FooterCTA";
import Copyright from "./FooterCopyright/FooterCopyright";


function Footer() {
    return (
        <footer className="flex flex-col items-center justify-between gap-10 py-[100px_60px] lg:gap-[30px]">
            <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:items-end">
                <Navbar direction="row" />
                <SocialIcons />
            </div>
            <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:items-end">
                <FooterCTA />
                <Copyright />
            </div>
        </footer>
    );
}

export default Footer;