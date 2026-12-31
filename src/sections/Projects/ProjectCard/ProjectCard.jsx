
import { Link } from 'react-router';
import { portfolioRepository } from '../../../data';

function ProjectCard() {
    const projectsCards = portfolioRepository.projects.listCards();

    return (
        <section className="project-showcase pb-[50px] lg:pb-[100px]">
            <div className="project-showcase-list relative flex w-full flex-col">
                {Array.isArray(projectsCards) && projectsCards.length > 0 && (
                    projectsCards.map((project) => (
                        project && (
                            <Link
                                className="project-card sticky top-[15px] z-[1] flex h-min w-full flex-none flex-col items-center gap-5 bg-white pb-[60px] no-underline lg:top-[50px] lg:pb-[100px] last:pb-0"
                                to={`/projects/${project.id}`}
                                key={project.id}
                            >
                                <div className="project-card-image-wrapper relative w-full flex-none overflow-hidden rounded-[10px] lg:h-[70vh]">
                                    {project.image && (
                                        <img
                                            className="project-card-image block h-full w-full object-cover object-center"
                                            src={project.image}
                                            alt={project.imageAlt || project.title || 'Project preview'}
                                        />
                                    )}
                                </div>

                                <div className="project-card-content relative flex h-min w-full min-w-[200px] flex-none flex-col items-start gap-2.5">
                                    {project.title && (
                                        <h2 className="project-card-title m-0 font-bold text-[36px] leading-[43px] lg:text-[56px] lg:leading-[67px]">
                                            {project.title}
                                        </h2>
                                    )}

                                    {project.description && (
                                        <p className="project-card-description m-0 h-auto w-full flex-none break-words font-normal text-gray whitespace-pre-wrap text-[18px] leading-[21px] lg:w-[60%] lg:text-[24px] lg:leading-7">
                                            {project.description}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        )
                    ))
                )}
            </div>
        </section>
    );
}

export default ProjectCard;
