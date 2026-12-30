type ClientOrganization = {
  imagePath: string;
  organizationName?: string;
};

const clientOrganizations: ClientOrganization[] = [
  { imagePath: "/images/client-logos/client-01.png" },
  { imagePath: "/images/client-logos/client-02.png", organizationName: "Steinsaltz Center" },
  { imagePath: "/images/client-logos/client-03.png", organizationName: "Maggid" },
  { imagePath: "/images/client-logos/client-04.png" },
  { imagePath: "/images/client-logos/client-05.png", organizationName: "Menorah" },
  { imagePath: "/images/client-logos/client-06.png" },
  {
    imagePath: "/images/client-logos/client-07.png",
    organizationName: "Orthodox Jewish Chamber of Commerce",
  },
  { imagePath: "/images/client-logos/client-08.png", organizationName: "Gefen" },
  { imagePath: "/images/client-logos/client-09.png", organizationName: "Tal" },
  { imagePath: "/images/client-logos/client-10.png", organizationName: "Tfutza Publications" },
  { imagePath: "/images/client-logos/client-11.png" },
  { imagePath: "/images/client-logos/client-12.png" },
  { imagePath: "/images/client-logos/client-13.png" },
  { imagePath: "/images/client-logos/client-14.png" },
  { imagePath: "/images/client-logos/client-15.png", organizationName: "Aish HaTorah" },
  { imagePath: "/images/client-logos/client-16.png" },
  { imagePath: "/images/client-logos/client-17.png", organizationName: "Feldheim" },
];

export default function ClientOrganizations() {
  return (
    <section
      className="clients-section section-pad"
      id="clients"
      aria-labelledby="clients-title"
    >
      <div className="container">
        <div className="clients-heading">
          <div className="section-index"> / CLIENTS &amp; PARTNERS</div>
          <div>
            <p className="eyebrow">LONGSTANDING COLLABORATIONS</p>
            <h2 id="clients-title">Trusted by Publishers &amp; Authors</h2>
            <p className="clients-subtitle">
              Over three decades of working with established publishers, organizations, and
              independent authors on projects of every scale.
            </p>
          </div>
        </div>

        <div className="clients-publishers">
          <div className="clients-subsection-heading">
            <h3>Publishers &amp; Organizations</h3>
            <p>
              Professional relationships built over 30 years, working with publishing houses,
              institutions, and organizations.
            </p>
          </div>
          <ul className="clients-grid" aria-label="Publishers and organizations Estie has worked with">
            {clientOrganizations.map((organization) => (
              <li className="client-logo" key={organization.imagePath}>
                <img
                  src={organization.imagePath}
                  alt={
                    organization.organizationName
                      ? `${organization.organizationName} logo`
                      : "Publisher or organization logo; name not identified"
                  }
                  loading="lazy"
                  decoding="async"
                  width="160"
                  height="90"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="clients-authors">
          <div className="authors-stat" aria-label="More than 150 individual clients">
            <strong>150+</strong>
            <span>Individual Clients</span>
            <i aria-hidden="true" />
          </div>
          <div className="authors-copy">
            <h3>Independent Authors &amp; Writers</h3>
            <p>
              Beyond established publishing houses, I have had the privilege of working with more
              than 150 individual clients, helping authors bring their manuscripts to publication
              with professional care and personal attention.
            </p>
            <p>
              Every author and every manuscript is different. Whether you&apos;re preparing your
              first book or working on a complex multi-volume project, your work receives the same
              dedication, patience, and attention to detail.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
