export interface RockBandDataProps {
    name: string;
    image: string;
    description: string;
    genre: string;
    yearFormed: number;
    country: string;
    members: string[];
    albums: number;
    awards: string[];
    influence: string;
    activeYears: string;
    website?: string;
}
export declare const data: RockBandDataProps[];
