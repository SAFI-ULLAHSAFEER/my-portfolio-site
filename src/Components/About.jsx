/**
 * About component
 *
 * Space for you to describe more about yourself.
 */

import React from "react";

/**
 * About background image
 *
 * Below is a sample image. Upload the image of your choice into the "images"
 * directory and import here for use. Then, set imageAltText to string that
 * represents what you see in that image.
 *
 * Need an image? Check out https://unsplash.com to download a image you
 * freely use on your site.
 */
import image from "../images/back.jpg";

const imageAltText = "white background";

/**
 * Sort description that expands on your title on the Home component.
 */
const description =
  "I'm a DevOps & Cloud Engineer with 2 years of experience across AWS infrastructure, Terraform Infrastructure as Code (IaC), Docker, Linux, and cloud automation. I design multi-AZ VPC networks, implement serverless cost-optimization workflows, and deploy containerized SaaS applications. I also lead the AWS Student Builder Group at MUST, a 500+ member cloud community.";

/**
 * List of some of skills or technologies you work on, are learning,
 * passionate about, or enjoy,
 */
const skillsList = [
  "AWS (EC2, S3, RDS, VPC, Lambda)",
  "Terraform (IaC) & Ansible",
  "Docker & Kubernetes",
  "Linux & Bash",
  "CI/CD — Jenkins & GitHub Actions",
  "Networking & Problem Solving",
];

/**
 * Use this to give more information about what you are passionate about,
 * how you best work, or even a quote. This will help someone learn more
 * about you on a professional level.
 */
const detailOrQuote =
  "Your circumstances may define where you start, but your dedication defines how far you can go.";

const About = () => {
  return (
    <section className="padding" id="about">
      <img className="background" src={image} alt={imageAltText} />
      <div
        style={{
          backgroundColor: "white",
          width: "50%",
          padding: "4rem",
          margin: "3rem auto",
          textAlign: "center",
        }}
      >
        <h2>About Myself</h2>
        <p className="large">{description}</p>
        <hr />
        <ul
          style={{
            textAlign: "left",
            columns: 2,
            fontSize: "1.25rem",
            margin: "2rem 3rem",
            gap: "3rem",
          }}
        >
          {skillsList.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <hr />
        <p style={{ padding: "1rem 3rem 0" }}>{detailOrQuote}</p>
      </div>
    </section>
  );
};

export default About;
