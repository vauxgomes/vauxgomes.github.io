export function HardSkillsSection() {
  return (
    <div id="hard-skills">
      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-800">
        🧑‍💻 Hard Skills
      </h2>

      <ul className="list-disc mt-2 pl-5 space-y-2 text-sm text-zinc-600 md:text-base">
        <li>
          <p>
            <b>Proficient</b>: Node.js, Typescript, JavaScript,, Express, Knex,
            Mongoose, Prisma ORM, Relational SQL (PostgreSQL, MySQL, SQLite),
            NoSQL (MongoDB), Git, Shell Scripting, Docker, AWS Services (S3,
            EC2), CI/CD, software development best practices (SOLID, Clean Code,
            Clean Architecture), agile methodologies (Scrum, Kanban), Jira
            Atlassian.
          </p>
        </li>
        <li>
          <p>
            <b>Intermediate</b>: AdonisJS, Spring Boot, Hibernate, Websocket,
            NextJS, AWS services (ECS, Lambda, API Gateway)
          </p>
        </li>
      </ul>
    </div>
  )
}