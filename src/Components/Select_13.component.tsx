


import style from '../Style/Components/Select_ABC.module.scss';

const Select_13 = () => {
    return (
        <>
            <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Analytical Thinking</h2>
                    </div>

                    <p>Analytical thinking is the ability to examine complex information and draw logical conclusions. This skill enables you to break down problems into smaller parts, evaluate evidence objectively and make informed decisions based on data.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_ee']}>
                            <p>Your score reflects how well you analyze situations and solve problems systematically. This ability is essential for critical reasoning and decision-making.</p>
                            <p>Research shows that strong analytical thinking skills are highly valued in various professional fields, particularly in leadership roles.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/mascot-analytycal_002.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_13;