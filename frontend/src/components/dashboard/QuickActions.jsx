import { useNavigate } from "react-router-dom";

export default function QuickActions(){

const navigate=useNavigate();

return(

<div className="bg-white rounded-2xl shadow-lg p-6">

<h2 className="text-2xl font-bold mb-6">
Quick Actions
</h2>

<button
onClick={()=>navigate("/resume")}
className="w-full bg-blue-600 text-white rounded-xl py-4 mb-4"
>

Analyze Resume

</button>

<button
onClick={()=>navigate("/generator")}
className="w-full bg-green-600 text-white rounded-xl py-4"
>

Generate Text

</button>

</div>

);

}