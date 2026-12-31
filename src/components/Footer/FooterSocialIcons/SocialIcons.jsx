import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import SocialLink from '../../common/SocialLink';

function SocialIcons() {
    const socialLinks = [
        {
            name: "Instagram",
            url: "https://www.instagram.com/ravi_reddy_yb/",
            icon: <FaInstagram />
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/ravi-kumar-reddy-y-b-9b7128232",
            icon: <FaLinkedin />
        },
        {
            name: "GitHub",
            url: "https://github.com/raviyb23",
            icon: <FaGithub />
        }
    ];

    return (
        <div className="flex items-center gap-5 text-[22px]" aria-label="Social media">
            {socialLinks.map((social) => (
                <SocialLink
                    key={social.name}
                    href={social.url}
                    label={social.name}
                    icon={social.icon}
                />
            ))}
        </div>
    );
}

export default SocialIcons;