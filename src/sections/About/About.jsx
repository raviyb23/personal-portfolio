import AboutIntro from "./AboutIntro/AboutIntro";
import MyStack from "./MyStack/MyStack";
import MySpecialPlace from "./MySpecialPlace/MySpecialPlace";
import MyStory from "./MyStory/MyStory";
import Experience from "../Experience/MyExperience";


function About() {
    return (
        <main className="about flex flex-col gap-[125px]">
            <div className="about-header flex w-full flex-col gap-[75px]">
                <AboutIntro />

                <div className="about-highlights flex flex-col gap-[50px] lg:flex-row">
                    <MyStack />
                    <MySpecialPlace />
                </div>
            </div>
            <MyStory />
            <Experience />
        </main>
    );
}

export default About;