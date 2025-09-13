
import style from '../Style/Components/Select_ABC.module.scss';

const Select_2 = () => {
    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>WHAT DOES THE TEST MEASURE?</h2>
                    </div>

                    <p>The IQ Labs Test is designed to measure general intelligence with high precision in an online environment. This test not only assesses overall cognitive ability but also evaluates five distinct aspects of intelligence:</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt']}>
                            <div>
                                <strong>1. Visual Perception</strong> The ability to interpret and understand visual information.
                            </div>
                            <div>
                                <strong>2. Abstract Reasoning</strong> The capacity to solve problems using conceptual thinking.
                            </div>
                            <div>
                                <strong>3. Pattern Recognition</strong> The skill to identify and analyze recurring themes or regularities.
                            </div>
                            <div>
                                <strong>4. Spatial Orientation</strong> The aptitude to understand and manipulate spatial relationships.
                            </div>
                            <div>
                                <strong>5. Analytical Thinking</strong> The proficiency in examining and evaluating complex information.
                            </div>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/cerebrum-maskot-with-laptop.avif" />
                        </div>

                    </div>

                    <p>By assessing these specific areas, the test provides insights into your cognitive strengths and potential areas for improvement.</p>
                </div>
            </div>
        </>
    );
}

export default Select_2;