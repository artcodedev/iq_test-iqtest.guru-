
import style from '../Style/Components/FullImg.module.scss';

interface Props {
    onClick: () => void
    name: string
    date: string
    id_cer: string
    test: string
}

const FullImg = ({...pr}: Props) => {
    return (
        <>

            <div className={style['FullImg']} onClick={pr.onClick}>
                <div className={style['FullImg_wrap']}>

                    <div className={style['FullImg_wrap_img']}>
                        <div className={style['FullImg_wrap_img_name']}>{pr.name}</div>
                        <div className={style['FullImg_wrap_img_test']}>{pr.test}</div>
                        <div className={style['FullImg_wrap_img_date']}>{pr.date}</div>
                        <div className={style['FullImg_wrap_img_id_cer']}>{pr.id_cer.toString().slice(0, 3)} {pr.id_cer.toString().slice(3)}</div>

                        <img src="./public/img/cer_update_v1.png" />
                    </div>

                </div>
            </div>

        </>
    );
}

export default FullImg;