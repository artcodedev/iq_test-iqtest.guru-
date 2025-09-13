


import style from '../Style/Components/Select_ABC.module.scss';

interface Props {
    result: number
    index: number
    pers: number
}

const Select_15 = ({ ...pr }: Props) => {

    const pr_res: number = (100 / 25) * (pr.result - 105);

    const visual_perception: string = (((39 / 100) * pr_res) + 21).toFixed(0);

    const abstract_reasoning: string = (((19 / 100) * pr_res) + 81).toFixed(0);

    const pattern_recognition: string = (((19 / 100) * pr_res) + 61).toFixed(0);

    const spatial_orientation: string = (((39 / 100) * pr_res) + 41).toFixed(0);

    const analytical_thinking: string = (((39 / 100) * pr_res) + 41).toFixed(0);

    const data = [
        { title: "Visual Perception", res: visual_perception, title_u: Number(visual_perception) < 41  ? "Average" : "Above Average" },
        { title: "Abstract Reasoning", res: abstract_reasoning, title_u: "Highly Intelligent" },
        { title: "Pattern Recognition", res: pattern_recognition, title_u: "Above Average" },
        { title: "Spatial Orientation", res: spatial_orientation, title_u: Number(spatial_orientation) < 61  ?  "Above Average" : "Intelligent" },
        { title: "Analytical Thinking", res: analytical_thinking, title_u: Number(analytical_thinking) < 61  ?  "Above Average" : "Intelligent" }

    ]
    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Your Results</h2>
                    </div>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_res']}>

                            <h5>Your IQ Results</h5>

                            <div className={style['Select_ABC_wrap_cont_res_cicle']}>

                                <svg viewBox="0 0 32 32" fill="none" stroke-width="1.5">
                                    <circle stroke='hsl(240 4.88% 83.92%)' cx="16" cy="16" r="14.5" role="presentation" stroke-dasharray={`${pr.pers} ${pr.pers}`} stroke-dashoffset="0" transform="rotate(-90 16 16)" stroke-linecap="round" ></circle>
                                    <circle cx="16" cy="16" style={{ transitionDuration: '.5s' }} r="14.5" role="presentation" stroke="currentColor" stroke-dasharray="91.106186954104 91.106186954104" stroke-dashoffset="16.26896195609001" transform="rotate(-90 16 16)" stroke-linecap="round"></circle>
                                </svg>

                                <span>{pr.result}</span>

                            </div>

                            <p>Your test results show a score higher than <span>67.29%</span> of the general population</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_block']}>

                            <div className={style['Select_ABC_wrap_cont_block_title']}>
                                <span>Cognitive Skill</span>
                                <span>Results</span>
                                <span>Ranking</span>
                            </div>

                            <div className={style['Select_ABC_wrap_cont_block_ul_st']}>

                                {data.map((e, i) => <><div className={`${style['Select_ABC_wrap_cont_block_ul_st_li_st']} `}>
                                    <span>{e.title}</span>
                                    <span>{e.res}</span>
                                    <span>{e.title_u}</span>

                                </div>

                                    {i + 1 != data.length ? <div className={style['Select_ABC_wrap_cont_block_ul_st_line']}></div> : ''}
                                </>)}

                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_15;