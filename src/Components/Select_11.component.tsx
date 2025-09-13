


import style from '../Style/Components/Select_ABC.module.scss';

const Select_11 = () => {
    return (
        <>
           <div className={style['Select_ABC']}>
                <div className={style['Select_ABC_wrap']}>
                    <div className={style['Select_ABC_wrap_title']}>
                        <h2>Spatial Orientation</h2>
                    </div>

                    <p>Spatial orientation is the ability to understand and manipulate spatial relationships. This skill allows you to visualise objects from different angles, navigate environments effectively and mentally rotate and transform shapes.</p>

                    <div className={style['Select_ABC_wrap_cont']}>

                        <div className={style['Select_ABC_wrap_cont_txt_ee']}>
                            <p>Your score reflects how well you perceive and reason about spatial relationships. This ability is crucial for tasks involving visual and spatial information.</p>
                            <p>Research shows that strong spatial orientation skills are valuable in fields like engineering, architecture, and design.</p>
                        </div>
                        <div className={style['Select_ABC_wrap_cont_img']}>
                            <img src="/public/img/mascot-spatial_002.avif" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Select_11;