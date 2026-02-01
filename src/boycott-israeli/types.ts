export interface Logo {
  type?: string | null;
  url?: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface CompanyAlternative {
  id: string;
  name: string;
  description?: string | null;
  website?: string | null;
  logo?: Logo | null;
}

export interface Company {
  id: string;
  name: string;
  description?: string | null;
  type?: string | null;
  website?: string | null;
  logo?: Logo | null;
  categories: Category[];
  alternatives: CompanyAlternative[];
}

export interface CategoriesResponse {
  code: number;
  status: string;
  data: Category[];
}

export interface CompaniesResponse {
  code: number;
  status: string;
  data: Company[];
}
