/**
 * Highlights component
 *
 * Separate section showcasing key AWS milestones and recognition:
 * re:Invent 2026 All Builders Welcome Grant, SAA-C03 certification,
 * and the 10,000 AIdeas Top 300 semi-finalist selection.
 */

import React from "react";

import reinventImg from "../images/highlights/reinvent-abw-grant.jpg";
import saaImg from "../images/highlights/aws-saa-certificate.jpg";
import aideasImg from "../images/highlights/aideas-top-300.jpg";

const highlightsList = [
  {
    tag: "AWS re:Invent 2026 · All Builders Welcome Grant",
    title: "Student Participant — one of four builders selected from Pakistan",
    image: reinventImg,
    imageAlt:
      "AWS re:Invent 2026 invitation letter and All Builders Welcome Grant confirmation email",
    description:
      "Selected as a Student Participant for the AWS re:Invent 2026 All Builders Welcome (ABW) Grant by Amazon Web Services. AWS fully sponsored conference registration, round-trip airfare to Las Vegas, and hotel accommodation. Due to a U.S. visa refusal I could not attend in person, but being selected for a global AWS program remains a milestone I am proud of.",
    quote:
      "Your circumstances may define where you start, but your dedication defines how far you can go.",
    meta: "Las Vegas, NV · Nov 30 – Dec 4, 2026 · Sponsored by AWS",
  },
  {
    tag: "AWS Certification",
    title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
    image: saaImg,
    imageAlt:
      "AWS Certified Solutions Architect – Associate certificate for Safi-Ullah Safeer",
    description:
      "After preparing for and passing the SAA-C03 exam, building EduOBEAI as my Final Year Project connected AWS concepts with real-world implementation. The official AWS documentation proved to be the most valuable resource — the key takeaway: understand the concepts, read the documentation, and apply what you learn through hands-on projects.",
    meta: "Issued Oct 28, 2026 · Valid through Oct 28, 2029 · Validation No. 2b72bc82a1d046249b96482d441c4ea0",
    link: "https://aws.amazon.com/verification",
    linkLabel: "Validate credential →",
  },
  {
    tag: "AWS 10,000 AIdeas Competition · Top 300 Semi-Finalist",
    title: "EduOBEAI — Top 300 Semi-Finalist, moving to the judging round",
    image: aideasImg,
    imageAlt:
      "AWS 10,000 AIdeas competition Top 300 semi-finalist list showing safiullahsafeer",
    description:
      "Progressed from Top 1,000 to Top 300 semi-finalists in the global 10,000 AIdeas competition by AWS with team members Muhammad Idrees and Moeed Rafique, completing the Building Phase and sharing the project on AWS Builder Center, where it is trending. EduOBEAI validates the vision that AI and AWS can transform Outcome-Based Education Systems — enabling real-time attainment tracking and accreditation-ready insights for developing regions.",
    meta: "Team: Safi-Ullah Safeer · Muhammad Idrees · Moeed Rafique",
  },
];

const Highlights = () => {
  return (
    <section className="padding" id="highlights">
      <div className="highlights-wrap">
        <h2 style={{ textAlign: "center" }}>Highlights</h2>
        <p className="small" style={{ textAlign: "center", marginTop: "0.5rem" }}>
          Milestones &amp; recognition from the AWS community
        </p>
        <div className="highlights-list">
          {highlightsList.map((item) => (
            <article className="highlight-card" key={item.title}>
              <img src={item.image} alt={item.imageAlt} />
              <div className="highlight-content">
                <span className="highlight-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="small highlight-desc">{item.description}</p>
                {item.quote && <p className="highlight-quote">“{item.quote}”</p>}
                <p className="highlight-meta">{item.meta}</p>
                {item.link && (
                  <a
                    className="highlight-link"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
