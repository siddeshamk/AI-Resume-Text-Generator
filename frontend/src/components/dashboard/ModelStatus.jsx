export default function ModelStatus(){

return(

<div className="bg-white rounded-2xl shadow-lg p-6">

<div className="flex items-center justify-between">

<h2 className="text-xl font-bold">
AI Model
</h2>

<div className="h-3 w-3 bg-green-500 rounded-full"/>

</div>

<p className="mt-5">
qwen2.5:1.5b
</p>

<p className="text-gray-500 mt-2">
Running Locally
</p>

</div>

);

}