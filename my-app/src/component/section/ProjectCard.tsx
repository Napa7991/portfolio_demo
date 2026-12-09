type ProjectProps = {
    title: string;
    description: string;
    image: string;
    githubLink: string;
    liveLink: string;
}

const ProjectCard = ({title,description,image,githubLink,liveLink}:ProjectProps)=>{
return(
    <div className="flex flex-col overflow-hidden rounded-lg border-2 border-gray-200 bg-white shadow-md">
        <div className="img  h-52 w-full bg-gray-600">
            <img src={image} alt={title}/>
        </div>
        <div className="info flex flex-1 flex-col gap-2 p-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="flex-1 text-sm text-gray-600">{description}</p>
            <div className="links mt-2 flex gap-4">
                <a href={githubLink} target="_blank" rel="nooepner noreferrer " className="flex-1 rounded border p-1 text-center">github</a>
                <a href={liveLink} target="_blank" rel="nooepner noreferrer " className="flex-1 rounded border p-1 text-center" >Live Link</a>
            </div>
        </div>
    </div>
)
}

export default ProjectCard