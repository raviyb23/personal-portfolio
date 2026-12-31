import projects from './projects';

const projectsCards = projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.cardDescription || project.description,
    image: project.image,
    imageAlt: project.imageAlt
}));

export default projectsCards;
