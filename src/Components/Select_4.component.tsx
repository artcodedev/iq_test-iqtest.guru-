


// import { useEffect, useState } from 'react';
import style from '../Style/Components/Select_ABC.module.scss';

interface Props {
    result: number
    index: number
    pers: number
}

const Select_4 = ({...pr}: Props) => {

    const data = [
        {title: "Above 131:", title_u: "Highly Intelligent"},
        {title: "116-130:", title_u: "Intelligent"},
        {title: "101-115:", title_u: "Above Average"},
        {title: "85-100:", title_u: "Average"},
        {title: "75-84:", title_u: "Below Average"},
        {title: "Below 70:", title_u: "Low"},


    ]

    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Analytical Thinking - Your Score</h2>
                    </div>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_res']}>

                            <h5>Your IQ Results</h5>

                            <div className={style['Select_ABC_wrap_cont_res_cicle']}>

                                <svg viewBox="0 0 32 32" fill="none" stroke-width="1.5">
                                    <circle stroke='hsl(240 4.88% 83.92%)' cx="16" cy="16" r="14.5" role="presentation" stroke-dasharray={`${91} ${91}`} stroke-dashoffset="0"  stroke-linecap="round" ></circle>
                                    <circle cx="16" cy="16" style={{ transitionDuration: '1s' }} r="14.5" role="presentation" stroke="currentColor" stroke-dasharray={`${91} ${91}`} stroke-dashoffset={pr.pers} transform="rotate(-90 16 16)" stroke-linecap="round"></circle>
                                </svg>

                                <span>{pr.result}</span>

                            </div>

                            <p>Your test results show a score higher than <span>67.29%</span> of the general population</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_block']}>
                            <h6>Current IQ Test Classification</h6>

                            <div className={style['Select_ABC_wrap_cont_block_ul']}>

                                {data.map((e, i) =>  <div className={`${style['Select_ABC_wrap_cont_block_ul_li_s']} ${i == pr.index ?  style['Select_ABC_wrap_cont_block_ul_active_s'] : ''} `}>
                                    <span>{e.title}</span>
                                    <span>{e.title_u}</span>
                                </div>)}

                                <div className={style['Select_ABC_wrap_cont_block_ul_line']}></div>

                            </div>
                            
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_4;