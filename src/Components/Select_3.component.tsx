
import style from '../Style/Components/Select_ABC.module.scss';

const Select_3 = () => {
    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>HOW IS YOUR SCORE CALCULATED?</h2>
                    </div>

                    <p>The IQ Labs Test uses a scientifically validated scoring method that starts with a baseline IQ score of 105. The scoring evaluates both easier and harder questions to provide a balanced measure of cognitive ability. Additionally, completion time is factored into the final score, rewarding participants who complete the test more quickly, ensuring a comprehensive assessment of both accuracy and cognitive processing speed.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_e']}>
                            <p>Your score is then compared to our extensive database of test-takers in your age group. This normalization process, similar to methods used in renowned tests like WAIS and Stanford-Binet, ensures your results are meaningful and age-appropriate.</p>
                            <p>IQ scores typically follow a normal distribution, with 100 as the average. About 68% of people score between 85-115, and 95% score between 70-130. Your score of 84 places you higher than 9.36% of the general population.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/age-chart_004.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_3;