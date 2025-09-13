


import style from '../Style/Components/Select_ABC.module.scss';

interface Props {
    result: number
    index: number
    pers: number
}

const Select_6 = ({...pr}: Props) => {

    const data = [
        {title: "Highly Intelligent", title_u: "Your ranking"},
        {title: "Intelligent", title_u: "Your ranking"},
        {title: "Above Average", title_u: "Your ranking"},
        {title: "Average", title_u: "Your ranking"},
        {title: "Below Average", title_u: "Your ranking"},
        {title: "Low", title_u: "Your ranking"},
    ]
    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Pattern Recognition - Your Score</h2>
                    </div>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_res']}>
                            
                            <div className={style['Select_ABC_wrap_cont_res_cicle']}>

                                <svg viewBox="0 0 32 32" fill="none" stroke-width="1.5">
                                    <circle stroke='hsl(240 4.88% 83.92%)' cx="16" cy="16" r="14.5" role="presentation" stroke-dasharray={`${100} ${100}`} stroke-dashoffset="0" transform="rotate(-90 16 16)" stroke-linecap="round" ></circle>
                                    <circle cx="16" cy="16" style={{ transitionDuration: '.5s' }} r="14.5" role="presentation" stroke="currentColor" stroke-dasharray="91.106186954104 91.106186954104" stroke-dashoffset={pr.pers} transform="rotate(-90 16 16)" stroke-linecap="round"></circle>
                                </svg>

                                <span>{pr.result}</span>

                            </div>

                            <h5>Above Average</h5>

                            <p>The above score indicates how many points you scored on the questions connected to <strong>Pattern Recognition</strong></p>

                        </div>
                        <div className={style['Select_ABC_wrap_cont_block']}>
                            <h6>Current IQ Test Classification</h6>

                            <div className={style['Select_ABC_wrap_cont_block_ul']}>

                                {data.map((e, i) =>  <div className={`${style['Select_ABC_wrap_cont_block_ul_li']} ${i == pr.index ?  style['Select_ABC_wrap_cont_block_ul_active'] : ''} `}>
                                    <span>{e.title}</span>
                                    <span>{e.title_u}</span>
                                </div>)}

                                <div className={style['Select_ABC_wrap_cont_block_ul_line']}></div>

                            </div>

                            <div className={style['Select_ABC_wrap_cont_block_line']}></div>

                            <p>This is how you compare to others who have taken the IQ Labs Test.</p>

                            
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_6;