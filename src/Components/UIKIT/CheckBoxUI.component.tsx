


import style from '../../Style/Components/UIKIT/CheckBoxUI.module.scss';

interface Props {
    checked: boolean
    onClick: () => void
    error?: boolean
}

const CheckBoxUI = ({...pr}: Props) => {

    return (
        <>
            <div
            className={`${style['CheckBoxUI']} ${pr.checked ? style['CheckBoxUI_check'] : ''}`}
            onClick={pr.onClick}
            style={pr.error ? {borderColor: 'red'} : {}}
            >

                {pr.checked ?
                    <svg aria-hidden="true" fill="none" role="presentation" stroke="currentColor" stroke-dasharray="22" stroke-dashoffset="44" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 17 18" >
                        <polyline points="1 9 7 14 15 4"></polyline>
                    </svg>
                    : <></>
                }

            </div>
        </>
    );
}

export default CheckBoxUI;