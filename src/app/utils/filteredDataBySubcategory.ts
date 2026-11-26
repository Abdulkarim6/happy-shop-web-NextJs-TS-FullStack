import { Product } from "./interfaces";


export const filteredDataBySubcategory = (categorySlug : Product, decodedSub_categories: string[]) => {
  // console.log(categorySlug.targetAudience?.toLowerCase(), decodedSub_categories[0]?.toLowerCase(), categorySlug.targetAudience?.toLowerCase() === decodedSub_categories[0]?.toLowerCase());
  // console.log(categorySlug.categorySlug?.split(" ").join("-").toLowerCase(), decodedSub_categories[1]?.toLowerCase(), categorySlug.categorySlug?.split(" ").join("-").toLowerCase() === decodedSub_categories[1]?.toLowerCase());
  // console.log(categorySlug.categorySlug?.split(" ").join("-").toLowerCase(), decodedSub_categories[0]?.toLowerCase(), categorySlug.categorySlug?.split(" ").join("-").toLowerCase() === decodedSub_categories[1]?.toLowerCase());
  
  const isMatchtargetAudience = categorySlug.targetAudience?.toLowerCase() === decodedSub_categories[0]?.toLowerCase(); // like: men
  const isMatchSubcategory = categorySlug.categorySlug?.split(" ").join("-").toLowerCase() === decodedSub_categories[1]?.toLowerCase(); //like : pant

    return isMatchtargetAudience && isMatchSubcategory;
}