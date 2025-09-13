import style from '../../Style/Components/UIKIT/SelectUI.module.scss';

const SelectUI = () => {


    return (
        <>
            <div className={style['SelectUI']}>

                <div className={style['SelectUI_wrap']}>

                    <div className={style['SelectUI_wrap_but']}>

                        <button>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18" height="18" width="18" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" clip-path="url(#locale_svg__a)"><path d="m3.75 6 4.5 4.5M3 10.5 7.5 6 9 3.75M1.5 3.75h9M5.25 1.5H6M16.5 16.5 12.75 9 9 16.5M10.5 13.5H15"></path></g><defs><clipPath id="locale_svg__a"><path fill="#fff" d="M0 0h18v18H0z"></path></clipPath></defs></svg>
                            <span>SOME text</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ><path d="m6 9 6 6 6-6"></path></svg>
                        </button>
                        
                    </div>

                </div>

            </div>

        </>
    );
}

export default SelectUI;