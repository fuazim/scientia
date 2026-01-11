export interface SEOMeta {
    title: string;
    description: string;
    canonical?: string;
    ogImage?: string;
    ogType?: 'website' | 'article';
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
}

export interface HotelJsonLd {
    name: string;
    description: string;
    url: string;
    image?: string;
    address: {
        streetAddress: string;
        addressLocality: string;
        postalCode: string;
        addressCountry: string;
    };
    telephone?: string;
    email?: string;
    priceRange?: string;
    starRating?: number;
}

export interface BlogPostJsonLd {
    headline: string;
    description: string;
    url: string;
    image?: string;
    datePublished: string;
    dateModified?: string;
    author: {
        name: string;
    };
}

/**
 * Generate SEO meta tags object.
 */
export function generateSEOMeta(meta: SEOMeta) {
    const siteName = 'Scientia Hotel';

    return {
        title: `${meta.title} | ${siteName}`,
        description: meta.description,
        canonical: meta.canonical,
        openGraph: {
            title: meta.title,
            description: meta.description,
            type: meta.ogType ?? 'website',
            image: meta.ogImage,
            site_name: siteName,
            ...(meta.publishedTime && { article: { publishedTime: meta.publishedTime } }),
            ...(meta.modifiedTime && { article: { modifiedTime: meta.modifiedTime } }),
            ...(meta.author && { article: { author: meta.author } }),
            ...(meta.section && { article: { section: meta.section } }),
            ...(meta.tags && { article: { tag: meta.tags } })
        },
        twitter: {
            card: 'summary_large_image',
            title: meta.title,
            description: meta.description,
            image: meta.ogImage
        }
    };
}

/**
 * Generate Hotel JSON-LD structured data.
 */
export function generateJsonLd(type: 'Hotel', data: HotelJsonLd): string;
export function generateJsonLd(type: 'BlogPosting', data: BlogPostJsonLd): string;
export function generateJsonLd(type: 'Hotel' | 'BlogPosting', data: HotelJsonLd | BlogPostJsonLd): string {
    if (type === 'Hotel') {
        const hotel = data as HotelJsonLd;
        return JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Hotel',
            name: hotel.name,
            description: hotel.description,
            url: hotel.url,
            image: hotel.image,
            address: {
                '@type': 'PostalAddress',
                ...hotel.address
            },
            telephone: hotel.telephone,
            email: hotel.email,
            priceRange: hotel.priceRange,
            ...(hotel.starRating && {
                starRating: {
                    '@type': 'Rating',
                    ratingValue: hotel.starRating
                }
            })
        });
    }

    if (type === 'BlogPosting') {
        const post = data as BlogPostJsonLd;
        return JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.headline,
            description: post.description,
            url: post.url,
            image: post.image,
            datePublished: post.datePublished,
            dateModified: post.dateModified ?? post.datePublished,
            author: {
                '@type': 'Person',
                name: post.author.name
            },
            publisher: {
                '@type': 'Organization',
                name: 'Scientia Hotel',
                logo: {
                    '@type': 'ImageObject',
                    url: 'https://scientiahotel.com/logo.png'
                }
            }
        });
    }

    return '';
}
