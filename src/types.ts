export type Language = 'en' | 'ar';

export type ProjectCategory = 
  | 'residential' 
  | 'commercial' 
  | 'land' 
  | 'hospitality' 
  | 'industrial' 
  | 'mixed_use';

export type ProjectStatus = 'pending' | 'approved' | 'rejected';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectSpecs {
  totalArea?: string;
  unitsAvailable?: number;
  completionDate?: string;
  developerName?: string;
  guaranteedYield?: string;
  paymentPlan?: LocalizedText;
}

export interface ProjectContact {
  type: 'owner' | 'broker';
  name: string;
  companyName?: string;
  phone: string;
  whatsapp: string;
  email: string;
}

export interface ProjectLocation {
  city: string;
  country: string;
  address: LocalizedText;
}

export interface InvestmentProject {
  id: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  category: ProjectCategory;
  price: number;
  minInvestment: number;
  expectedRoi: string;
  location: ProjectLocation;
  images: string[];
  specs: ProjectSpecs;
  contact: ProjectContact;
  status: ProjectStatus;
  featured: boolean;
  submittedAt: string;
  approvedAt?: string;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  city: string;
  minPrice: number;
  maxPrice: number;
  minRoi: number;
  sortBy: 'newest' | 'price_asc' | 'price_desc' | 'roi_desc';
}

export interface ProjectSubmission {
  titleEn: string;
  titleAr: string;
  shortDescriptionEn: string;
  shortDescriptionAr: string;
  fullDescriptionEn: string;
  fullDescriptionAr: string;
  category: ProjectCategory;
  price: number;
  minInvestment: number;
  expectedRoi: string;
  city: string;
  country: string;
  addressEn: string;
  addressAr: string;
  images: string[];
  totalArea?: string;
  unitsAvailable?: number;
  completionDate?: string;
  developerName?: string;
  guaranteedYield?: string;
  paymentPlanEn?: string;
  paymentPlanAr?: string;
  contactType: 'owner' | 'broker';
  contactName: string;
  companyName?: string;
  phone: string;
  whatsapp: string;
  email: string;
}
