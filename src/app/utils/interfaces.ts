// import { ObjectId } from "mongodb";
import { StaticImageData } from "next/image";
import Swal from "sweetalert2";

export type Product = {
  _id?: string;
  rating?: number;
  ageGroup?: string | null;
  DateAdded?: Date | string;
  isAdmin?:boolean;

  productName: string;
  categorySlug: string;
  subCategorySlug?: string;
  description: string;
  brand: string;
  targetAudience: string;
  image: string;
  price: number;
  inStock: number;
  size: string[] | [];
  color: string[];
}

export interface CategoriesByAudienceType  {
  image: string;
  categoryTitle:string;
  categorySlug:string;
  description: string;
};

export type typeforcategories = {
  targetAudience: string;
  bannerImg: StaticImageData;
  bannerTitle: string;
  bannerSubTitle: string;
  categoriesByAudience: CategoriesByAudienceType[];
};

export interface CategoriesForAllType {
  _id: string ;
  thumbnail: string ;
  targetAudience:string;
  men?: CategoriesByAudienceType[];
  women?: CategoriesByAudienceType[];
  kids?: CategoriesByAudienceType[];
  accessories?: CategoriesByAudienceType[];
};

export interface ReviewType {
  _id: string;
  customerName: string;
  location: string;
  review: string;
  profile: string;
  rating: number;
  createdAt: string;
};

export interface UserType{
  _id:string;
  name:string;
  email:string;
  password:string;
  role?:string;
}

export type OrderedDataype = {
  _id?: string;
  status:string;
  buyerId?:string;
  productId: string;
  productName: string;
  productImg: string;
  productQuantity: number;
  productQsize: string;
  productPrice: number;
  buyerEmail?:string
};

export const Toast = Swal.mixin({
  toast: true,
  position: "top-start",
  showConfirmButton: false,
  timer: 1500,
  padding:"10px 10px",
  customClass:{
     title:'mx' 
  },
  timerProgressBar: true,
});
 

export type AddressType = {
  _id?: string;
  buyerEmail: string;
  phone: number;
  region: string;
  city: string;
  area: string;
  house: string;
};
    