import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from '@heroicons/react/20/solid'

interface datatype {
    heading: string;
    imgSrc: string;
    paragraph: string;
    // link: string;
}

const Aboutdata: datatype[] = [
    {
        heading: "Masjid",
        imgSrc: "/images/aboutus/imgOne.svg",
        paragraph: 'Tempat ibadah yang nyaman di dalam lokasi perumahan.'
        // link: ''
    },
    {
        heading: "Ruang Terbuka Hijau",
        imgSrc: "/images/aboutus/imgTwo.svg",
        paragraph: 'Area hijau seluas 425,60 m² untuk nuansa asri.'
        // link: 'Learn more'
    },
    {
        heading: "One Gate System",
        imgSrc: "/images/aboutus/imgThree.svg",
        paragraph: 'Untuk keamanan dan kenyamanan penghuni.'
        // link: 'Learn more'
    },
     {
        heading: "Jalan & Drainase",
        imgSrc: "/images/aboutus/imgThree.svg",
        paragraph: 'Jalan kompleks yang memadai (1.004,71 m²) dan sistem drainase terpadu..'
        // link: 'Learn more'
    },

]

const Aboutus = () => {
    return (

        <div id="aboutus-section">
            <div className='mx-auto max-w-7xl px-4 py-24 my-32 lg:px-10 bg-lightgrey rounded-3xl relative'>
                <Image src="/images/aboutus/dots.svg" width={100} height={100} alt="dots-image" className="absolute bottom-1 -left-20" />
                <h3 className='text-center text-green text-lg tracking-widest'>APA YANG DIDAPAT</h3>
                <h4 className='text-center text-4xl lg:text-65xl font-bold'>Fasilitas Lengkap untuk Kehidupan Berkualitas.</h4>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 my-16 gap-x-16 lg:gap-x-12'>
                    {Aboutdata.map((item, i) => (
                        <div key={i} className='hover:bg-navyblue bg-white rounded-3xl mt-16 pt-10 pl-8 pb-10 pr-6 shadow-xl group'>
                            <h4 className='text-4xl font-semibold  text-black mb-5 group-hover:text-white'>{item.heading}</h4>
                            <Image src={item.imgSrc} alt={item.imgSrc} width={100} height={100} className="mb-5" />
                            <h4 className='text-lg font-normal text-black group-hover:text-offwhite mb-5'>{item.paragraph}</h4>
                            {/* <Link href="#" className='text-lg font-semibold group-hover:text-white text-blue hover-underline'>
                                {item.link}
                                <ChevronRightIcon width={20} height={20} />
                            </Link> */}
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}

export default Aboutus;