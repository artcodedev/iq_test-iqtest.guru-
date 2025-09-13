
import style from '../Style/Components/HeaderQI.module.scss';


const HeaderQI = () => {

    const names = [
        'Adam', 'Wilson', 'Charles', 'Miller', 'Dale', 'William', 'Edward', 'Ellis', 'Piers', 'Conall', 'Amelia', 'Gladys'
    ]

    return (
        <>
            <div className={style['HeaderQI']}>
                <div className={style['HeaderQI_wrap']}>
                    <span>{names[Number((Math.random() * (11 - 0 + 1) + 0).toFixed(0))]}</span>
                    Just Bought her IQ Score!
                    <img src={`/public/svg/flag_${!Math.round(Math.random()) ? 'USA' : 'UK'}.svg`} />
                    <span className={style['HeaderQI_wrap_iq']}>IQ 97</span>
                </div>
            </div>
        </>
    );
}

export default HeaderQI;