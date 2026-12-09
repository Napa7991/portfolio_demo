import { project } from "./project"
import ProjectCard from "./ProjectCard"
const Project = () => {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 mt-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {project.map((p)=>(
                <ProjectCard key={p.title}{...p}/>
            ))}
        </div>
    </section>
  )
}

export default Project