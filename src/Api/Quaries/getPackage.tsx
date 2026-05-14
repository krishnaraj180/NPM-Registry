import type PackageDetails from "../Types/PackageDetails";

export async function getpackage(name:string):Promise<PackageDetails>{
   const res = await fetch(`https://registry.npmjs.org/${name}`)
   const data = await res.json()

   return data as PackageDetails;
}