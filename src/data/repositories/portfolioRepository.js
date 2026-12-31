import experiences from '../experiences';
import myExperiences from '../myExperience';
import projects from '../projects';
import projectsCards from '../projectsCards';
import skills from '../skills';
import myStack from '../myStack';

// Central read-only data boundary for portfolio features.
export const portfolioRepository = {
    experiences: {
        list: () => experiences,
        listDetailed: () => myExperiences,
    },
    projects: {
        list: () => projects,
        listCards: () => projectsCards,
        findById: (id) =>
            projects.find((project) => String(project.id) === String(id)),
    },
    skills: {
        list: () => skills,
    },
    stack: {
        list: () => myStack,
    },
};
