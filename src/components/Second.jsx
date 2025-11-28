import React from 'react'
import rectangle from '../assets/rectangle.svg'
import one from '../assets/1.svg'
import two from '../assets/2.svg'
import three from '../assets/3.svg'
import four from '../assets/4.svg'
import five from '../assets/5.svg'
import six from '../assets/6.svg'
import verh from '../assets/verh.svg'
import air from '../assets/air.svg'
import vent from '../assets/vent.svg'



const Second = () => {
    return (
        <>
            <div className='flex'>
                <div className='ml-32 pt-30'>
                    <p className='text-[#495E4C] text-[45px] font-semibold'>Предоставляемые</p>
                    <p className='text-[#495E4C] text-[45px] font-semibold'>Услуги</p>
                    <p className='text-[#848484] text-[16px] mt-7'>При разработке проекта предложим техническое решение<br></br>
                        оптимальное по соотношению цены и качества, оно<br></br>
                        идеально впишется в ваш дизайн, а также будет учитывать<br></br>
                        все ваши пожелания.</p>
                    <p className='text-[#848484] text-[16px] mt-7'>Монтаж выполняется опытными бригадами с соблюдением<br></br>
                        всех действующих технических норм, правил безопасности<br></br>
                        и строго по согласованному проекту.</p>
                    <p className='text-[#848484] text-[16px] mt-7 mb-11'>Одинаково эффективно выполняем проектирование и<br></br>
                        монтаж на объектах любой сложности – от небольшой<br></br>
                        квартиры, до объектов со сложными технологическими<br></br>
                        процессами на основе действующей нормативной<br></br>
                        документации.</p>
                </div>


                <div className='flex w-[676] h-[655] bg-[#D9FADD] rounded-[65px] gap-12 ml-58 mt-10'>
                    <div className='mt-28 ml-8'>
                        <div className='flex gap-4 mb-8'>
                            <img src={one} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Проектирование систем<br></br>
                                вентиляции любой сложности</p>
                        </div>
                        <div className='flex gap-4 mb-8'>
                            <img src={two} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Монтаж приточной вентиляции</p>
                        </div>
                        <div className='flex gap-4 mb-8'>
                            <img src={three} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Монтаж вытяжной вентиляции</p>
                        </div>
                        <div className='flex gap-4 mb-8'>
                            <img src={four} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Монтаж вентиляции с<br></br>
                                увлажнением воздуха</p>
                        </div>
                        <div className='flex gap-4 mb-8'>
                            <img src={five} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Монтаж вентиляции с<br></br>
                                рекуператором</p>
                        </div>
                        <div className='flex gap-4 mb-8'>
                            <img src={six} alt="" />
                            <p className='text-[#495D4C] text-[20px]'>Монтаж вентиляции с<br></br>
                                осушением для бассейна</p>
                        </div>
                    </div>
                    <img src={rectangle} alt="" />
                </div>
            </div>
        </>
    )
}

export default Second