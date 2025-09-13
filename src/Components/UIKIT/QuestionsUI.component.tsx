import { useState } from "react";
import style from '../../Style/Components/UIKIT/QuestionsUI.module.scss';

interface Props {
    title: string
    answer: string
    border: boolean
}

const QuestionsUI = ({...pr}: Props ) => {

    const [open, setOpen] = useState<boolean>(false);

    return (
        <>
            <div className={style['QuestionsUI']}>
                <div className={style['QuestionsUI_wrap']} style={ pr.border ? {borderBottom: '1px solid #e5e7eb'} : {}}>
                    <div className={style['QuestionsUI_wrap_title']} onClick={() => setOpen(open ? false : true)}>

                        <div className={style['QuestionsUI_wrap_title_txt']}>{pr.title}</div>
                        <div className={`${style['QuestionsUI_wrap_title_but']} ${open ? style['QuestionsUI_wrap_title_but_rotate'] : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                        </div>

                    </div>

                    <div className={`${style['QuestionsUI_wrap_hidden']} ${open ? style['QuestionsUI_wrap_active']: ''}`}>
                        <p>{pr.answer}</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default QuestionsUI;