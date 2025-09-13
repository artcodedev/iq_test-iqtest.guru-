
import style from '../Style/Components/PersonalIQReport.module.scss';


const PersonalIQReport = () => {
    return (
        <>
            <div className={style['PersonalIQReport']}>
                <div className={style['PersonalIQReport_wrap']}>

                    <div className={style['PersonalIQReport_wrap_section']}>

                        <div className={style['PersonalIQReport_wrap_section_title']}>
                            <img src="./public/svg/logo.svg"></img>
                            <p>Personal IQ Report</p>
                        </div>

                        <div className={style['PersonalIQReport_wrap_section_txt']}>
                            <p>Your results reveal fascinating insights into your cognitive strengths and untapped potential. With scores that place you among the top performers in key areas, your abilities in Logic and Pattern Recognition are truly exceptional:</p>
                        </div>

                         <div className={style['PersonalIQReport_wrap_section_blur']}>

                            <div className={style['PersonalIQReport_wrap_section_blur_cont']}>
                                <div className={style['PersonalIQReport_wrap_section_blur_cont_wr']}>
                                    <div>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 23 22" data-sentry-element="IconLockKey" data-sentry-source-file="personal-report-new.component.tsx"><path fill="currentColor" d="M5.404 20.9q-.661 0-1.133-.462a1.5 1.5 0 0 1-.471-1.11V9.366q0-.648.471-1.11a1.56 1.56 0 0 1 1.133-.462h1.444V5.657q0-1.89 1.361-3.224Q9.57 1.1 11.502 1.1q1.93 0 3.29 1.333t1.36 3.224v2.137h1.444q.661 0 1.133.462.471.462.471 1.11v9.962q0 .65-.471 1.11a1.56 1.56 0 0 1-1.133.462zm6.099-4.714q.775 0 1.325-.531t.549-1.276q0-.732-.552-1.3-.552-.57-1.328-.57-.775 0-1.325.57-.549.569-.549 1.307 0 .74.552 1.27t1.328.53M8.452 7.794h6.096V5.657a2.85 2.85 0 0 0-.888-2.115q-.89-.87-2.158-.87-1.269 0-2.16.87a2.85 2.85 0 0 0-.89 2.115z"></path></svg>
                                        <div>To read the full report, you need full access</div>
                                    </div>
                                </div>
                            </div>

                            <p>Your compatibility with Scorpio is a mystery. We have found many positive aspects but there are Your compatibility with Scorpio is a mystery. We have found many positive aspects but there are also pitfalls that can destroy your relationship and prevent you from starting a new one.</p>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}

export default PersonalIQReport;