import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function ATSScoreCard({ score }) {

    return(

<div className="bg-white rounded-2xl shadow-lg p-8">

<h2 className="text-2xl font-bold text-center mb-5">
ATS Score
</h2>

<div className="w-44 mx-auto">

<CircularProgressbar
value={score}
text={`${score}%`}
/>

</div>

</div>

);

}