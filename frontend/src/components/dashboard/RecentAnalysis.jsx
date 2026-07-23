export default function RecentAnalysis({ data = [] }) {

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-5">
                Recent Analyses
            </h2>

            {data.length === 0 ? (
                <p className="text-gray-500">
                    No analyses yet.
                </p>
            ) : (
                data.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-between py-4 border-b"
                    >
                        <div>
                            <p className="font-semibold">
                                {item.filename}
                            </p>

                            <p className="text-gray-500">
                                ATS Score
                            </p>
                        </div>

                        <div className="font-bold text-blue-700">
                            {item.ats_score}%
                        </div>
                    </div>
                ))
            )}

        </div>
    );
}