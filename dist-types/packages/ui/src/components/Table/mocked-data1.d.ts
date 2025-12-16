export interface DataProps {
    name: string;
    owner: {
        name: string;
        profilePicture?: string;
        link?: string;
    };
    type: 'documentation' | 'library' | 'service' | 'website' | 'other';
    description?: string;
    tags?: string[];
    lifecycle: 'experimental' | 'production';
}
export declare const data: DataProps[];
