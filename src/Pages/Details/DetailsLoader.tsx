import type { Params } from "react-router-dom";
import { getpackage } from "../../Api/Quaries/getPackage";
import type PackageDetails from "../../Api/Types/PackageDetails";

interface LoaderArgs{
    params:Params
}

export interface DetailsLoaderResult{
    details:PackageDetails
}

export async function DetailsLoader({params}:LoaderArgs):Promise<DetailsLoaderResult>{
    const {name} = params;

    if(!name){
        throw new Error("Name must be provided")
    }
    const details = await getpackage(name)
    return {
        details
    }
}