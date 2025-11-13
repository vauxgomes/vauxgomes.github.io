export function KeyAchievementsSection() {
  return (
    <div id="key-achievements">
      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-800">
        🗝️ Key achievements
      </h2>

      <ul className="list-disc mt-2 pl-5 space-y-2 text-sm text-zinc-600 md:text-base">
        <li>
          <p>
            <b>Reduced by 80%</b> (from 10 to 2 working days) the schedule
            building time by showing professors, class locations, and courses
            schedule conflicts in real time across several school branches
            through a drag-and-drop web application using <b>Node.js</b> (
            <b>Express</b>, <b>Knex</b>
            ), <b>PostgreSQL</b>, and <b>Docker</b> for a concise and fast
            deploy.
          </p>
        </li>
        <li>
          <p>
            <b>Decreased by 70%</b> (from 1s to ~300ms) the estimated time for
            consulting fiber cable connections after rerouting or cuts on a
            cabling management app by constructing a tree-like structure to
            track internet signals through several decent routes using{' '}
            <b>Java</b> and <b>Spring Boot</b> with <b>Hibernate</b>,{' '}
            <b>PostgreSQL</b>, <b>AWS Lambda Functions</b>, and <b>Kafka</b>.
          </p>
        </li>
        <li>
          <p>
            <b>Cut by 10%</b> (from 10 to 9) the rate of critical bugs reaching
            production by actively promoting and ensuring the team's adherence
            to <b>good coding practices</b> and <b>pair review</b>.
          </p>
        </li>
        <li>
          <p>
            <b>Designed and built</b> a management app for environmental
            licenses contract renewal, enabling automated email alerts, data
            organization, role assignment, and control of licenses renewal
            processes using <b>Node.js</b> (<b>Express</b>, <b>Knex</b>),{' '}
            <b>PostgreSQL</b>, <b>Docker</b>, and <b>AWS services</b> (<b>EC2</b>
            , <b>S3</b>)
          </p>
        </li>
      </ul>
    </div>
  )
}