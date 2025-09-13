


import { useState } from 'react';
import style from '../../Style/Components/UIKIT/FrequentlyAskedQuestionsUI.module.scss';

interface Props {
    title: string
    answer: string
}

const FrequentlyAskedQuestionsUI = ({...pr}: Props) => {

    const [open, setOpen] = useState<boolean>(false);

    return (
        <>

            <div className={style['FrequentlyAskedQuestionsUI']}>

                <h2 onClick={() => setOpen(open ? false : true)}>
                    <div>{pr.title}</div>
                    <div className={`${open ? style['FrequentlyAskedQuestionsUI_rotate'] : style['FrequentlyAskedQuestionsUI_no_rotate']}`}>
                        <svg aria-hidden="true" fill="none" focusable="false" height="1em" role="presentation" viewBox="0 0 24 24" width="1em"><path d="M15.5 19l-7-7 7-7" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg>
                    </div>
                </h2>

                <div className={`${style['FrequentlyAskedQuestionsUI_item_txt']} ${open ? style['FrequentlyAskedQuestionsUI_item_active'] : ''}`}>
                    <p>{pr.answer}</p>
                </div>
            </div>

        </>
    );
}

export default FrequentlyAskedQuestionsUI;