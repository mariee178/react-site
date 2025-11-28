import React from 'react'
import leaf from '../assets/leaf.svg'
// import kvart from '../assets/kvart.svg'
// import magaz from '../assets/magaz.svg'
// import fitness from '../assets/fitness.svg'
// import pool from '../assets/pool.svg'
import kvartiri from '../assets/kvartiri.svg'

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
                {/* <div className='flex gap-12 ml-32'>
                    <img src={kvart} alt="" />
                    <img src={magaz} alt="" />
                    <img src={fitness} alt="" />
                    <img src={pool} alt="" />
                </div> */}
                <div className=''>
                    <div className='w-[257px] h-[135px] bg-[#ffffff] rounded-[25px] flex-col shadow-xl absolute'>
                        <img src={kvartiri} alt="" />
                        <p className='text-[#78C081] text-[16px] ml-4'>Квартиры и офисы</p>
                        <div className='w-[119px] h-[28px] bg-[#D9FADD] relative rounded-tr-[10px] rounded-br-[10px]'>
                            <p>от 100 000 ₽</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Third