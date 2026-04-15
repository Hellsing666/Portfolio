import aboutSvg from "../assets /about.svg";
import SectionTitle from "./SectionTitle";

const About = () => {
  return (
    <section className="bg-white py-20" id="about">
      <div className="align-element grid md:grid-cols-2 items-center gap-16">
        <img src={aboutSvg} className="w-full h-64" />
        <article>
          <SectionTitle text="About Me" />
          <p className="text-slate-600 mt-8 leading-loose">
            I&apos;m a passionate developer who loves building web apps as a
            hobby. From crafting clean, responsive frontends with React to
            designing RESTful APIs with Node.js and Express, I enjoy the full
            journey of bringing ideas to life on the web. When I&apos;m not
            coding, I&apos;m exploring new technologies and finding ways to
            make things faster, simpler, and more useful.
          </p>
        </article>
      </div>
    </section>
  );
};
export default About;
