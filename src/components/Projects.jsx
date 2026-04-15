import { useState, useEffect } from "react";
import ProjectsCard from "./ProjectsCard";
import SectionTitle from "./SectionTitle";
import { getProjects } from "../lib/contentful";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Failed to fetch projects from Contentful:", err);
        setError("Failed to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section className="py-20 align-element" id="projects">
      <SectionTitle text="Web Creations" />

      {loading && (
        <div className="py-16 grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white rounded-lg shadow-md h-80 animate-pulse"
            >
              <div className="bg-slate-200 h-64 rounded-t-lg w-full" />
              <div className="p-8 space-y-3">
                <div className="bg-slate-200 h-4 rounded w-1/2" />
                <div className="bg-slate-200 h-3 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="py-16 text-center text-red-500 font-medium">
          {error}
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <div className="py-16 text-center text-slate-500">
          No projects found. Add some entries in Contentful!
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="py-16 grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectsCard key={project.id} {...project} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
