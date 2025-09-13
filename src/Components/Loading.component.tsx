

import { CircularProgress } from '@mui/material';
import style from '../Style/Components/Loading.module.scss';

const Loading = () => {
    return (
        <>
            <div className={style['Loading']}>
                <div className={style['Loading_wrap']}>
                    <CircularProgress size="50px" color="inherit" />
                </div>
            </div>
        </>
    );
}

export default Loading;