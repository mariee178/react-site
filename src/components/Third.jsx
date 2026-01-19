import React from 'react'
import leaf from '../assets/leaf.svg'
import kvartiri from '../assets/kvartiri.svg'
import stores from '../assets/stores.svg'
import fitness from '../assets/fitness.svg'
import pool from '../assets/pool.svg'

const Third = () => {
    return (
        <>
            <div>
                <div className='ml-32'>
                    <p className='text-[#495E4C] font-semibold text-[45px] pt-20'>Комплексное Решение По Монтажу<br></br>
                        И Вентиляции Под Ключ</p>
                </div>
                <div className="">
                    <img src={leaf} alt="" />
                </div>
                <div className='flex gap-12'>
                    <div className='w-[257px] h-[135px] bg-[#ffffff] rounded-[25px] flex-col shadow-xl relative'>
                        <img src={kvartiri} alt="" />
                        <p className='text-[#78C081] text-[16px] ml-4'>Квартиры и офисы</p>
                        <div className='w-[119px] h-7 bg-[#D9FADD] rounded-tr-[10px] rounded-br-[10px] absolute bottom-22'>
                            <p className='text-[#495D4C] text-[15px] font-semibold'>от 100 000 ₽</p>
                        </div>
                    </div>

                    <div className='w-[257px] h-[135px] bg-[#ffffff] rounded-[25px] flex-col shadow-xl relative'>
                        <img src={stores} alt="" />
                        <p className='text-[#78C081] text-[16px] ml-4'>Магазины и ТЦ</p>
                        <div className='w-[119px] h-7 bg-[#D9FADD] rounded-tr-[10px] rounded-br-[10px] absolute bottom-22'>
                            <p className='text-[#495D4C] text-[15px] font-semibold'>от 100 000 ₽</p>
                        </div>
                    </div>

                    <div className='w-[257px] h-[135px] bg-[#ffffff] rounded-[25px] flex-col shadow-xl relative'>
                        <img src={fitness} alt="" />
                        <p className='text-[#78C081] text-[16px] ml-4'>Фитнес центры</p>
                        <div className='w-[119px] h-7 bg-[#D9FADD] rounded-tr-[10px] rounded-br-[10px] absolute bottom-22'>
                            <p className='text-[#495D4C] text-[15px] font-semibold'>от 150 000 ₽</p>
                        </div>
                    </div>

                    <div className='w-[257px] h-[135px] bg-[#ffffff] rounded-[25px] flex-col shadow-xl relative'>
                        <img src={pool} alt="" />
                        <p className='text-[#78C081] text-[16px] ml-4'>Бассейны</p>
                        <div className='w-[119px] h-7 bg-[#D9FADD] rounded-tr-[10px] rounded-br-[10px] absolute bottom-22'>
                            <p className='text-[#495D4C] text-[15px] font-semibold'>от 150 000 ₽</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Third