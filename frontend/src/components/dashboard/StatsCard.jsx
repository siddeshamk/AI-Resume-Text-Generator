export default function StatsCard({
    title,
    value,
    color="blue"
}){

return(

<div className="bg-white rounded-2xl shadow-lg p-6">

<h2 className="text-gray-500 text-lg">
{title}
</h2>

<div className={`text-5xl font-bold text-${color}-600 mt-4`}>
{value}
</div>

</div>

);

}