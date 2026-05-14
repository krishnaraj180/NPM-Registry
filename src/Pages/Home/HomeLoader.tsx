import { getLoaderPackage } from "../../Api/Quaries/getLoaderPackage";
import type PackageDetails from "../../Api/Types/PackageDetails";

export interface HomeLoaderResult{
    featuredPackages:PackageDetails[];
}

export async function HomeLoader():Promise<HomeLoaderResult>{
    const featuredPackages = await getLoaderPackage();

    return{
        featuredPackages
    }

}