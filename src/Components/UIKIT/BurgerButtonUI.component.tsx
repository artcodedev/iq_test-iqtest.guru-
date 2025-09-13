
import style from '../../Style/Components/UIKIT/BurderButtonUI.module.scss';

interface Props {
    burder: boolean
    onClick: () => void
}

const BurgerButtonUI = ({...pr}: Props) => {

    return (
        <>
            <div className={style['BurgerButtonUI']}>
                <div className={style['BurgerButtonUI_wrap']}>
                    <div className={style['BurgerButtonUI_wrap_cont']} onClick={pr.onClick}>

                        <div className={`${style['BurgerButtonUI_wrap_cont_line']} ${pr.burder ? style['BurgerButtonUI_wrap_cont_line_top'] : ''}`}></div>

                        <div className={`${style['BurgerButtonUI_wrap_cont_line']} ${pr.burder ? style['BurgerButtonUI_wrap_cont_hidden'] : ''}`}></div>

                        <div className={`${style['BurgerButtonUI_wrap_cont_line']} ${pr.burder ? style['BurgerButtonUI_wrap_cont_line_bottom'] : ''}`}></div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default BurgerButtonUI;