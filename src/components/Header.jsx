import React from 'react'
import { MapPin } from 'lucide-react';
import logo from '../assets/logo.svg';
import { Phone } from 'lucide-react';
import fon from '../assets/fon.svg'



const HeaderComponent = () => {
    return (
        <>
            <div className='fon'>
                <div className='flex pt-8 pb-8 ml-14 mr-14'>
                    <div>
                        <img src={logo} alt="" />
                    </div>
                    <div className=' flex gap-14 items-center ml-36 mr-36'>
                        <h1 className='text-[#344236]'>Услуги</h1>
                        <h1 className='text-[#344236]'>О нас</h1>
                        <h1 className='text-[#344236]'>Польза продукта</h1>
                        <h1 className='text-[#344236]'>Оборудование</h1>
                        <h1 className='text-[#344236]'>Этапы работы</h1>
                        <h1 className='text-[#344236]'>Отзывы</h1>
                    </div>
                    <button className='font-bold text-[#FFFFFF] bg-[#5CCD6A] pt-3 pb-3 pr-10 pl-10 rounded-2xl'>Связаться</button>

                </div>
                <div className='ml-32'>
                    <p className='text-[64px] text-[#495E4C] font-semibold'>Чистый Воздух</p>
                    <p className='text-[64px] text-[#495E4C] font-semibold'>Вместе С</p>
                    <p className='text-[64px] text-[#78C081] font-bold'>PASCAL VENT</p>
                    <p className='text-[22px] text-[#7CA381] mt-5'>Проектирование, поставка и монтаж систем<br></br>вентиляции и кондиционирования</p>
                </div>
                <div>
                    <div className='flex gap-18 ml-32 mt-12'>
                        <div className='flex items-center'>
                            <MapPin size={32} color="#7CA381" />
                            <p className='m-5'>Московский регион,<br></br>Москва</p>
                        </div>
                        <div className='flex items-center'>
                            <Phone size={32} color="#7CA381" />
                            <p className='m-5'>+ 7 492 373 63 31<br></br>
                                + 7 424 367 89 29</p>
                        </div>
                    </div>
                </div>
                <button className='mb-12 mt-18 ml-32 pt-6 pb-6 pr-38 pl-38 bg-[#5CCD6A] rounded-3xl font-bold tracking-wider'><p className='text-[20px] text-[#FFFFFF]'>Оставить заявку</p></button>
            </div>
        </>

    )
}

export default HeaderComponent

