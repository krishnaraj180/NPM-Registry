import type { packageSummary } from "../Api/Types/PackageSummary";
import { SearchPackages } from "../Api/Quaries/SearchPackage"; 

export interface SearchLoaderResults{
  searchResults:packageSummary[]
}

export async function SearchLoader({request}:{request:Request}):Promise<SearchLoaderResults>{
  const { searchParams } = new URL (request.url);
  const term = searchParams.get("term")
    if(!term){
        throw new Error ("Search term must be provided")
      }
const results = await SearchPackages(term);
return {
  searchResults:results
}
           
}
  