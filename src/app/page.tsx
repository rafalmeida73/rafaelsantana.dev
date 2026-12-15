import { Suspense } from "react";

import { BackToTheTop } from "@/components/BackToTheTop";
import { ChangeColor } from "@/components/ChangeColor";
import { Container } from "@/components/Container";
import { InfoCard } from "@/components/InfoCard";
import InitialContent from "@/components/InitialContent";
import { Line } from "@/components/Line";
import { ProjectCard } from "@/components/ProjectCard";
import { Techs } from "@/components/Techs";
import { Title } from "@/components/Title";
import { experiments, projects } from "@/utils/projects";
import { techs } from "@/utils/techs";

export default async function Home() {
  return (
    <main className="overflow-x-hidden">
      <div className="relative">
        <InitialContent />
      </div>

      <Container>
        <section className="mt-10 mb-16">
          <Title title="About" focusText="Me" />

          <p className="text-center text-[1rem] text-white">
            Full-stack developer with 5+ years of experience building production
            mobile and web products end to end, specialized in React Native with
            Node.js/TypeScript back-ends. Currently at Medsystems, shipping
            applications used daily by sales, logistics and customers —
            including inventory with barcode/data-matrix scanning integrated
            with the company ERP. Previously ~2 years fully remote at WebJump,
            building e-commerce apps for large Brazilian retailers and a major
            bank. I use AI in my development workflow every day and study AI
            engineering in TypeScript (LangChain.js, LangGraph.js, RAG, MCP,
            Vercel AI SDK).
          </p>
        </section>

        <section className="mt-10">
          <Title title="My Recent" focusText="Projects" />

          {projects.map((project) => (
            <div key={project.title} className="my-5">
              <InfoCard>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  link={project.link}
                  android={project.android}
                  ios={project.ios}
                  images={project.images}
                  techs={project.techs}
                  year={project.year}
                />
              </InfoCard>
            </div>
          ))}
        </section>

        <section className="mt-10">
          {experiments.map((project) => (
            <div key={project.title} className="my-5">
              <InfoCard>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  link={project.link}
                  android={project.android}
                  ios={project.ios}
                  images={project.images}
                  techs={project.techs}
                  year={project.year}
                />
              </InfoCard>
            </div>
          ))}
        </section>

        <section className="mt-10 mb-16">
          <Title title="Education" />

          <div className="mt-7 flex flex-col items-center justify-center gap-8 text-center md:flex-row">
            <div>
              <p className="text-primary">
                Associate Degree in Systems Analysis and Development
              </p>
              <div className="mt-2 flex items-center justify-center">
                <p>Uninove</p>
                <div className="mx-2 h-1 w-1 rounded-full bg-white" />
                <p>2019–2021</p>
              </div>
            </div>

            <div className="md:from-primary/0 md:to-primary/0 md:via-primary/40 h-px w-full bg-linear-to-r md:h-[5.2rem] md:w-px" />

            <div>
              <p className="text-primary">
                Postgraduate Diploma in Full-Stack Development
              </p>
              <div className="flex w-full items-center justify-center">
                <p>Senac</p>
                <div className="mx-2 h-1 w-1 rounded-full bg-white" />
                <p>2022–2023</p>
              </div>
            </div>
          </div>
        </section>

        <Line />
      </Container>

      <section className="my-10">
        <Title title="My" focusText="Skillset" />

        <p className="mx-auto mt-5 mb-5 max-w-5xl px-6 text-center text-sm text-white">
          React Native · TypeScript · Node.js · NestJS · GraphQL · Expo · Jest ·
          DDD · CI/CD · RAG · LangChain · ERP integration
        </p>
        <Techs techs={techs} />
      </section>

      <footer className="flex flex-col items-center justify-center overflow-y-hidden py-10">
        <Suspense>
          <ChangeColor />
        </Suspense>
      </footer>

      <BackToTheTop />
    </main>
  );
}
