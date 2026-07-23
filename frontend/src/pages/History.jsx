import { useEffect, useState } from "react";

import { getHistory } from "../services/history";

import AnalysisModal from "../components/history/AnalysisModal";

export default function History() {

    const [history, setHistory] = useState([]);

    const [selectedAnalysis, setSelectedAnalysis] = useState(null);

    useEffect(() => {

        getHistory().then(setHistory);

    }, []);

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">
                Resume History
            </h1>

            <div className="bg-white rounded-2xl shadow-lg">

                {history.length === 0 ? (

                    <p className="p-6">
                        No resumes analyzed.
                    </p>

                ) : (

                    history.map((item, index) => (

                        <div
                            key={index}
                            className="flex justify-between items-center p-6 border-b"
                        >

                            <div>

                                <h2 className="font-bold text-lg">
                                    {item.filename}
                                </h2>

                                <p className="text-gray-500">
                                    ATS Score: {item.ats_score}%
                                </p>

                            </div>

                            <button
                                onClick={() => setSelectedAnalysis(item)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                            >
                                View
                            </button>

                        </div>

                    ))

                )}

            </div>

            <AnalysisModal
                analysis={selectedAnalysis}
                onClose={() => setSelectedAnalysis(null)}
            />

        </div>

    );

}