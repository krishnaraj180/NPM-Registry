import type { packageSummary } from "../Api/Types/PackageSummary";
import { Link } from "react-router-dom";

interface PackageListItemProps{
  pack:packageSummary
}

export default function PackageListItem({pack}:PackageListItemProps){
 const renderedItems = (pack.keywords||[]).map((keyword)=>{
      return(
        <div key={keyword} className="border py-0.5 px-1 text-xs text-slate-600 rounded">
           {keyword}
        </div>
      )
 })

 return(
    <div className="border p-4 rounded flex justify-between items-center">
        <div className="flex flex-col gap-2">
             <Link to={`/packages/${pack.name}`} className="text-xl font-bold">
                {pack.name}
             </Link>
             <p className="text-sm text-gray-700">
                {pack.description}
             </p>
             <div className="flex gap-1">
                {renderedItems}
             </div>
        </div>
        <div>
            <Link to={`/packages/${pack.name}`} className="px-3 py-2 rounded bg-black text-white text-lg ">
               View
            </Link>
        </div>
    </div>
)}