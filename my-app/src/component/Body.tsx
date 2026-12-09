import Home from "./Home"
import Project from "./section/Project"
export const Body = () => {
  return (
    <main>
      <section id="home">
        <Home/>
      </section>
      <section id="project">
        <Project/>
        
      </section>
      <section id="about">
        Hello This is the about page
      </section>
      <section id="contact">
        Hello This is contact page
      </section>
      <section id="try">
        Hello this is try page
      </section>
    </main>
  )
}
