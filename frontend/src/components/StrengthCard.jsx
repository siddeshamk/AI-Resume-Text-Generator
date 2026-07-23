export default function StrengthCard({ strengths = [] }) {
  return (
    <div className="rounded-2xl bg-white shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-4">
        Strengths
      </h2>

      <ul className="space-y-3">

        {strengths.map((item,index)=>(
          <li key={index}>
            ✅ {item}
          </li>
        ))}

      </ul>

    </div>
  );
}