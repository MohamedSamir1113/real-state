import { Navbar } from './Navbar'
export const Header = () => {
    return (
        <div
            className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden'
            style={{ backgroundImage: "url('/header_img.png')" }}
            id='Header'
        >
            <Navbar />
            <div className='container text-white text-center mx-auto py-6 px-4 md:px-20 lg:px-32'>
                <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block font-semibold pt-20 max-w-3xl'>Explore homes that fit your dreams</h2>

                <div className='mt-16 space-x-6'>
                    <a href="#Projects" className='border border-white px-8 py-3 rounded'>Projects</a>
                    <a href="#Contact" className='bg-blue-500 px-8 py-3 rounded'>Contact Us</a>
                </div>
            </div>
        </div>
    );
};
