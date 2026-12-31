import HeroSection from './HeroSection/HeroSection';
import MyStory from '../About/MyStory/MyStory';
import Skills from '../Skills/Skills';
import Experience from '../Experience';

function Home() {
    return (
        <>
            <HeroSection />
            <Experience />
            <Skills />
            <MyStory />
        </>
    );
}

export default Home;