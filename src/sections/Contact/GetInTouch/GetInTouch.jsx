import { FiMail, FiPhone } from 'react-icons/fi';

function GetInTouch() {
    const contactUs = {
        mail: 'raviyb445@gmail.com',
        phone: '+91 7093805291'
    };

    return (
        <div className="get-in-touch flex flex-col gap-5">
            <h2 className="get-in-touch-title text-[46px] leading-[55px] font-bold text-black-soft lg:text-[56px] lg:leading-[67px]">
                Get In Touch<span>.</span>
            </h2>

            <p className="get-in-touch-description text-[18px] leading-[21px] text-gray lg:text-[24px] lg:leading-7">
                Have an opportunity, project, or idea in mind<span>?</span> I'd love
                to connect, discuss possibilities, and explore how we can work
                together.
            </p>

            <div className="get-in-touch-details flex flex-col gap-[15px]">
                <a className="get-in-touch-item flex w-max items-center gap-2.5 text-[18px] leading-[21px] text-gray" href={`mailto:${contactUs.mail}`}>
                    <div className="get-in-touch-item-icon rounded-full border border-current p-[5px] leading-0">
                        <FiMail className="get-in-touch-icon" aria-hidden="true" />
                    </div>
                    <div className="get-in-touch-text">{contactUs.mail}</div>
                </a>

                <a className="get-in-touch-item flex w-max items-center gap-2.5 text-[18px] leading-[21px] text-gray" href={`tel:${contactUs.phone}`}>
                    <div className="get-in-touch-item-icon rounded-full border border-current p-[5px] leading-0">
                        <FiPhone className="get-in-touch-icon" aria-hidden="true" />
                    </div>
                    <div className="get-in-touch-text">{contactUs.phone}</div>
                </a>
            </div>
        </div>
    );
}

export default GetInTouch;