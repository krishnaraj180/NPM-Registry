import { useLoaderData } from "react-router-dom";
import type { SearchLoaderResults} from "./SearchLoader"
import PackageListItem from "../Components/PackageListItem";

const SearchPage = () => {

  const {searchResults} = useLoaderData() as SearchLoaderResults
  const renderedResults = searchResults.map((results)=>{
    return <PackageListItem pack={results} key={results.name}/>
  })
  
  
  return (
    <div>
      <h1 className="text-2xl font-bold my-6">Search Results</h1>
      <div className="space-y-4 mt-4">
        {renderedResults}
      </div>
    </div>
  )
}

export default SearchPage