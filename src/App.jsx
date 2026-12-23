/**
 * Application component
 *
 * To contain application wide settings, routes, state, etc.
 */

import React from "react";

import About from "./Components/About";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Highlights from "./Components/Highlights";
import Home from "./Components/Home";
import Portfolio from "./Components/Portfolio";

import "./styles.css";

/**
 * This object represents your information. The project is set so that you
 * only need to update these here, and values are passed a properties to the
 * components that need that information.
 *
 * Update the values below with your information.
 *
 * If you don't have one of the social sites listed, leave it as an empty string.
 */
const siteProps = {
  name: "Safi-Ullah Safeer",
  title: "DevOps & Cloud Engineer · AWS Certified Solutions Architect – Associate",
  email: "Safiullahsafeer454@gmail.com",
  gitHub: "SAFI-ULLAHSAFEER",
  instagram: "safiullah_abbaxi",
  linkedIn: "safiullah-abbasi",
  medium: "safi-ullahsafeer",
  devto: "safi-ullah",
  youTube: "",
};

const primaryColor = "#4E567E";
const secondaryColor = "#D2F1E4";

const App = () => {
  return (
    <div id="main">
      <Header />
      <Home name={siteProps.name} title={siteProps.title} />
      <About />
      <Highlights />
      <Portfolio />
      <Footer {...siteProps} primaryColor={primaryColor} secondaryColor={secondaryColor} />
    </div>
  );
};

export default App;
