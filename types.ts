export interface Venture {
  id: string;
  name: string;
  url: string;
  description: string;
  logoUrl?: string; // If undefined, we might use a generator or placeholder
  isGenerated?: boolean; // Flag to trigger generation if logo is missing
  themeColor: string;
}

export interface GeneratedAsset {
  key: string;
  base64Url: string;
}