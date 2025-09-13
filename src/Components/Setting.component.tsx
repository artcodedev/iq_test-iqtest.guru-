

import style from '../Style/Components/Setting.module.scss';
import SelectUI from './UIKIT/SelectUI.component';

const Setting = () => {

    return (
        <>
            <div className={style['Setting']}>

                <div className={style['Setting_cont']}>

                    <button>
                        <svg aria-hidden="true" fill="none" focusable="false" height="1em" role="presentation" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="1em"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                    </button>
                    <div className={style['Setting_cont_header']}>
                        <h3>Settings</h3>
                    </div>

                    <div className={style['Setting_cont_main']}>

                        <div className={style['Setting_cont_main_leng']}>
                           <SelectUI />
                        </div>

                        <div className={style['Setting_cont_main_name']}>
                            <div className={style['Setting_cont_main_name_label']}>Name <span>*</span></div>

                            <div className={style['Setting_cont_main_name_input']}>
                                <input type="text" />
                            </div>
                        </div>

                        <button className={style['Setting_cont_main_but']}>
                            Update Changes
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Setting;