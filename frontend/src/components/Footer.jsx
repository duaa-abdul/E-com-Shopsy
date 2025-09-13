import React from 'react'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div>
                    <h1 className='mb-5 w32'>E_com</h1>
                    <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ea velit doloribus vel illo tempore exercitationem mollitia eum officiis voluptas quisquam labore iure, itaque sed alias, consequatur illum, nesciunt quas at.</p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>CPMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-500'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>


                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-500'>
                        <li>+1 212-345-6789</li>
                        <li>dduaa@gmail.com</li>
                    </ul>
                </div>

            </div>

            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2025@ E_com  All  Right Reserved.</p>
            </div>


        </div>
    )
}

export default Footer
