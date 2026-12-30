import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  portfolioProjects,
  type PortfolioProject,
} from "../data/portfolioProjects";

const portfolioPdf =
  "https://www.dropbox.com/s/3650b55ajub8b9x/ED%20Press%20Solutions%20at%20a%20glance.pdf?dl=0";

const categoryLabels = {
  "cover-and-interior": "Cover & Interior Design",
  "interior-typesetting": "Interior Typesetting",
} as const;

type GalleryImage = {
  src: string;
  label: string;
};

function getGalleryImages(project: PortfolioProject): GalleryImage[] {
  return [
    ...(project.coverImage
      ? [{ src: project.coverImage, label: "Finished book cover" }]
      : []),
    ...project.interiorImages.map((src, index) => ({
      src,
      label: `Interior sample ${index + 1}`,
    })),
  ];
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeImages = activeProject ? getGalleryImages(activeProject) : [];
  const activeImageCount = activeImages.length;
  const activeImage = activeImages[activeImageIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject) {
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      } else if (event.key === "ArrowLeft" && activeImageCount > 1) {
        setActiveImageIndex((current) => (current + activeImageCount - 1) % activeImageCount);
      } else if (event.key === "ArrowRight" && activeImageCount > 1) {
        setActiveImageIndex((current) => (current + 1) % activeImageCount);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject, activeImageCount]);

  const openProject = (project: PortfolioProject) => {
    setActiveImageIndex(0);
    setActiveProject(project);
  };

  const showPreviousImage = () => {
    setActiveImageIndex((current) => (current + activeImageCount - 1) % activeImageCount);
  };

  const showNextImage = () => {
    setActiveImageIndex((current) => (current + 1) % activeImageCount);
  };

  return (
    <section className="portfolio-section section-pad" id="portfolio">
      <div className="container">
        <div className="section-heading portfolio-heading">
          <div className="section-index">05 <span> / SELECTED WORK</span></div>
          <div>
            <p className="eyebrow">A THOUGHTFUL APPROACH TO EVERY PAGE</p>
            <h2>Attention to <em>every detail.</em></h2>
          </div>
          <p className="heading-aside">
            A selection of real projects, from illustrated books to intricate multilingual and
            academic layouts.
          </p>
        </div>
        <div className="portfolio-grid">
          {portfolioProjects.map((project, index) => {
            const firstInteriorImage = project.interiorImages[0];
            const defaultImage = project.coverImage ?? firstInteriorImage;
            if (!defaultImage) return null;

            const hasHoverImage =
              Boolean(project.coverImage) &&
              Boolean(firstInteriorImage) &&
              project.coverImage !== firstInteriorImage;

            return (
              <article className="portfolio-item" key={project.id}>
                <figure className="portfolio-figure">
                  <button
                    className={`portfolio-image-button${hasHoverImage ? " has-hover-image" : ""}`}
                    type="button"
                    aria-label={`Open ${project.title} project gallery`}
                    onClick={() => openProject(project)}
                  >
                    <img
                      className="portfolio-card-image portfolio-card-image-default"
                      src={defaultImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    {hasHoverImage && (
                      <img
                        className="portfolio-card-image portfolio-card-image-interior"
                        src={firstInteriorImage}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <span className="portfolio-zoom-hint">View gallery</span>
                  </button>
                  <figcaption className="portfolio-caption">
                    <div className="portfolio-caption-heading">
                      <span className="portfolio-id">
                        PROJECT {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="portfolio-category">
                        {categoryLabels[project.category]}
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    {project.publisher && <p>{project.publisher}</p>}
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
        <a
          className="portfolio-pdf-link"
          href={portfolioPdf}
          target="_blank"
          rel="noreferrer"
        >
          View the full portfolio PDF <ArrowUpRight size={15} strokeWidth={1.7} />
        </a>
        <dialog
          className={`portfolio-lightbox${activeImage?.label === "Finished book cover" ? " is-cover-preview" : ""}`}
          ref={dialogRef}
          aria-labelledby="portfolio-lightbox-title"
          onCancel={(event) => {
            event.preventDefault();
            setActiveProject(null);
          }}
          onClose={() => setActiveProject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          {activeProject && activeImage && (
            <div className="portfolio-lightbox-content">
              <div className="portfolio-lightbox-heading">
                <div>
                  <p className="eyebrow">PROJECT DETAIL</p>
                  <h3 id="portfolio-lightbox-title">{activeProject.title}</h3>
                  {activeProject.publisher && <p>{activeProject.publisher}</p>}
                  <p className="portfolio-lightbox-category">
                    {categoryLabels[activeProject.category]}
                  </p>
                  <p className="portfolio-lightbox-description">
                    {activeProject.description}
                  </p>
                </div>
                <button
                  className="portfolio-lightbox-close"
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close project gallery"
                  onClick={() => setActiveProject(null)}
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="portfolio-gallery-stage">
                <img
                  className={`portfolio-lightbox-image${activeImage.label === "Finished book cover" ? " is-cover" : ""}`}
                  src={activeImage.src}
                  alt={`${activeProject.title} — ${activeImage.label}`}
                />
                {activeImageCount > 1 && (
                  <>
                    <button
                      className="portfolio-gallery-arrow portfolio-gallery-previous"
                      type="button"
                      aria-label="Show previous project image"
                      onClick={showPreviousImage}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      className="portfolio-gallery-arrow portfolio-gallery-next"
                      type="button"
                      aria-label="Show next project image"
                      onClick={showNextImage}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </>
                )}
              </div>
              {activeImageCount > 1 && (
                <div className="portfolio-gallery-thumbnails" aria-label="Project images">
                  {activeImages.map((galleryImage, index) => (
                    <button
                      className={`portfolio-gallery-thumbnail${index === activeImageIndex ? " is-active" : ""}`}
                      key={galleryImage.src}
                      type="button"
                      aria-label={`Show ${galleryImage.label.toLowerCase()}`}
                      aria-pressed={index === activeImageIndex}
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <img src={galleryImage.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <p className="portfolio-gallery-image-label">
                {activeImage.label}
                {activeImageCount > 1 && ` · ${activeImageIndex + 1} of ${activeImageCount}`}
              </p>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
