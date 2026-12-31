import { Link, useParams } from 'react-router';
import { FiArrowUpRight } from 'react-icons/fi';

import { portfolioRepository } from '../../../data';

function ProjectNotFound() {
    return (
        <section className="project-detail project-detail-not-found flex min-h-[50vh] flex-col justify-center">
            <h1>Project not found.</h1>
            <Link className="project-detail-back w-fit text-primary-hover no-underline hover:text-primary hover:underline" to="/projects">
                Back to projects
            </Link>
        </section>
    );
}

function ProjectSpecifications({ project }) {
    const specifications = [
        { label: 'Client', value: project.client },
        { label: 'Year', value: project.year },
        { label: 'My Role', value: project.role }
    ].filter((item) => item.value);

    if (specifications.length === 0) {
        return null;
    }

    return (
        <div className="project-detail-specs flex flex-col gap-6 border-y border-border py-6 lg:gap-12 lg:border-0 lg:py-0">
            {specifications.map((item) => (
                <div className="project-detail-spec" key={item.label}>
                    <span className="text-xs font-semibold uppercase text-text-secondary">{item.label}</span>
                    <p className="mt-[5px] text-[18px] font-medium text-text-primary">{item.value}</p>
                </div>
            ))}
        </div>
    );
}

function ProjectSection({ title, content }) {
    if (!content || (Array.isArray(content) && content.length === 0)) {
        return null;
    }

    return (
        <div className="project-detail-section">
            <h2 className="m-0 mb-5 text-[24px] leading-[1.2] font-bold text-text-primary lg:text-[32px]">{title}</h2>
            {Array.isArray(content) ? (
                <ul className="grid list-disc gap-2 pl-5">
                    {content.map((item, index) => (
                        <li className="break-words text-[18px] leading-[1.6] text-text-secondary" key={`${title}-${index}`}>{item}</li>
                    ))}
                </ul>
            ) : (
                <p className="m-0 whitespace-pre-wrap break-words text-[18px] leading-[21px] font-normal text-text-secondary">{content}</p>
            )}
        </div>
    );
}

function ProjectInformation({ project }) {
    const sections = [
        { title: 'About', content: project.about },
        { title: 'Our Client', content: project.clientDetails },
        { title: 'Challenges', content: project.challenges },
        { title: 'Results', content: project.results },
        { title: 'My Contributions', content: project.contributions }
    ];

    return (
        <div className="project-detail-sections flex flex-col gap-12 lg:gap-16">
            {sections.map((section) => (
                <ProjectSection
                    key={section.title}
                    title={section.title}
                    content={section.content}
                />
            ))}
        </div>
    );
}

function ProjectGallery({ gallery }) {
    if (!Array.isArray(gallery) || gallery.length === 0) {
        return null;
    }

    return (
        <div className="project-detail-gallery grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6 lg:p-5">
            {gallery.map((item, index) => {
                const image = typeof item === 'string' ? item : item?.image;
                const imageAlt = typeof item === 'string'
                    ? `Project gallery image ${index + 1}`
                    : item?.imageAlt || `Project gallery image ${index + 1}`;

                if (!image) {
                    return null;
                }

                return (
                    <div
                        className={`project-detail-gallery-item h-fit overflow-hidden rounded-md border border-primary-hover bg-background-light p-[50px] shadow-[rgba(0,0,0,0.19)_0_10px_20px,rgba(0,0,0,0.23)_0_6px_6px] lg:rounded-lg ${
                            index < 2 ? 'project-detail-gallery-item-half' : 'project-detail-gallery-item-full lg:col-span-2'
                        }`}
                        key={`${image}-${index}`}
                    >
                        <img className="block h-auto w-full object-contain" src={image} alt={imageAlt} />
                    </div>
                );
            })}
        </div>
    );
}

function ProjectTestimonial({ testimonial }) {
    if (!testimonial) {
        return null;
    }

    const description = testimonial.description || testimonial.quote;
    const profileImage = testimonial.profileImage || testimonial.image;
    const name = testimonial.name || testimonial.clientName;
    const designation = testimonial.designation || testimonial.role;

    if (!description && !name && !designation && !profileImage) {
        return null;
    }

    return (
        <figure className="project-detail-testimonial m-0 rounded-[16px] border-2 border-primary-hover bg-background-light p-10 lg:rounded-[24px] lg:p-12">
            {description && <blockquote className="m-0 mb-6 text-[22px] leading-[1.6] text-text-primary">{description}</blockquote>}
            {(profileImage || name || designation) && (
                <figcaption className="flex items-center gap-4">
                    {profileImage && (
                        <img
                            className="size-[50px] rounded-full object-cover"
                            src={profileImage}
                            alt={name ? `${name} profile` : 'Client profile'}
                        />
                    )}
                    {(name || designation) && (
                        <div>
                            {name && <strong className="text-[18px] text-text-primary">{name}</strong>}
                            {designation && <span className="text-[14px] text-text-secondary">{designation}</span>}
                        </div>
                    )}
                </figcaption>
            )}
        </figure>
    );
}

function ProjectDetail() {
    const { id } = useParams();
    const project = portfolioRepository.projects.findById(id);

    if (!project) {
        return <ProjectNotFound />;
    }

    return (
        <section className="project-detail flex flex-col gap-10 pb-16 pt-[75px] font-sans text-text-primary lg:gap-16 lg:pb-24 lg:pt-[100px]">
            <div className="project-detail-heading flex items-start justify-between gap-5">
                <div className="project-detail-title max-w-[1350px]">
                    <h2 className="m-0 text-[50px] font-bold leading-[50px] tracking-[-2px] text-text-primary lg:text-[70px] lg:leading-[70px] lg:tracking-[-2.8px]">
                        {project.title}<span className="text-primary-hover">.</span>
                    </h2>
                    {project.description && <p className="mt-5 max-w-[650px] text-[18px] leading-[18px] tracking-[-0.72px] text-gray lg:text-[24px] lg:leading-6 lg:tracking-[-0.96px]">{project.description}</p>}
                </div>

                {project.projectUrl && (
                    <a
                        className="project-detail-link flex size-[50px] flex-none items-center justify-center rounded-full bg-primary-hover text-white no-underline transition-colors duration-200 hover:bg-primary focus-visible:bg-primary"
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} project`}
                    >
                        <FiArrowUpRight className="size-6" aria-hidden="true" />
                    </a>
                )}
            </div>

            {project.image && (
                <div className="project-detail-image-wrapper w-full overflow-hidden rounded-md bg-background-light lg:rounded-lg">
                    <img
                        className="project-detail-image block h-auto w-full object-contain"
                        src={project.image}
                        alt={project.imageAlt || project.title}
                    />
                </div>
            )}

            <div className="project-detail-content flex flex-col gap-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
                <div className="project-detail-sidebar lg:border-r lg:border-border lg:pr-12">
                    <ProjectSpecifications project={project} />
                </div>
                <div className="project-detail-main">
                    <ProjectInformation project={project} />
                </div>
            </div>

            <ProjectGallery gallery={project.gallery} />
            <ProjectTestimonial testimonial={project.testimonial} />

            <Link className="project-detail-back w-fit text-primary-hover no-underline hover:text-primary hover:underline" to="/projects">
                Back to projects
            </Link>
        </section>
    );
}

export default ProjectDetail;
