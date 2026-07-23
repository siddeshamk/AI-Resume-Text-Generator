import { useEffect, useState } from "react";

import StatsCard from "../components/dashboard/StatsCard";
import ModelStatus from "../components/dashboard/ModelStatus";
import RecentAnalysis from "../components/dashboard/RecentAnalysis";
import QuickActions from "../components/dashboard/QuickActions";

import ATSLineChart from "../components/charts/ATSLineChart";

import { getDashboard } from "../services/dashboard";
import { getAnalytics } from "../services/analytics";

export default function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {

        const fetchData = async () => {

            try {

                const dashboardData = await getDashboard();
                const analyticsData = await getAnalytics();

                setDashboard(dashboardData);
                setAnalytics(analyticsData);

            } catch (error) {
                console.error(error);
            }

        };

        fetchData();

    }, []);

    return (

        <div>

            <h1 className="text-5xl font-bold mb-10">
                Welcome Back 👋
            </h1>

            <div className="grid md:grid-cols-3 gap-6">

                <StatsCard
                    title="Analyses"
                    value={dashboard?.analyses ?? 0}
                />

                <StatsCard
                    title="Average ATS"
                    value={`${dashboard?.average_score ?? 0}%`}
                />

                <ModelStatus />

            </div>

            <div className="mt-8">

                <ATSLineChart
                    data={analytics?.trend ?? []}
                />

            </div>

            <div className="grid lg:grid-cols-2 gap-6 mt-8">

                <RecentAnalysis
                    data={dashboard?.recent ?? []}
                />

                <QuickActions />

            </div>

        </div>

    );

}