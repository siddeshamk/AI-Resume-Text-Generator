export default function SkillsCard({
  title,
  items = [],
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg">

      <h2 className="mb-4 text-2xl font-bold">
        {title}
      </h2>

      <div className="flex flex-wrap gap-3">

        {items.length === 0 ? (
          <p>No data available</p>
        ) : (
          items.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-blue-100 px-4 py-2 text-blue-700"
            >
              {skill}
            </span>
          ))
        )}

      </div>

    </div>
  );
}