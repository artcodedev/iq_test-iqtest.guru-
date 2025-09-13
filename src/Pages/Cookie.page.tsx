import { Link } from "react-router-dom";
import Footer from "../Components/Footer.component";
import Header from "../Components/Header.component";
import Main from "../Components/Main.componet";
import style from '../Style/Pages/Cookies.module.scss'
import { useEffect, useRef } from 'react';

const Cookies = () => {

    const ref = useRef(null);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, []);
    return (
        <>
            <Header showMenu={false} time={false} minutes={0} seconds={0} />

            <Main>
                <div className={style['Cookies']} ref={ref}>

                    <div className={style['Cookies_wrap']}>

                        <Link to="/">

                            <button>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"></path></svg>
                                Back
                            </button>
                        </Link>

                        <div className={style['Cookies_wrap_cont']}>
                            <h1>Cookies</h1>

                            <h3 >Cookie Policy</h3>
                            <p >
                                This Cookie Policy outlines the use of cookies and similar technologies on our website <a href="" rel="noopener noreferrer nofollow">IQ Labs's Website</a> (herein
                                referred to as “IQ Labs”). It details how cookies are used to enhance your experience and improve our services.
                            </p>
                            <p >
                                IQ Labs oversees the collection of information via cookies on your device. For any inquiries or further information, please contact us via our 
                                <a href="mailto:IqLabs.online@hotmail.com" rel="noopener noreferrer nofollow"> contact page</a>.
                            </p>
                            <p >This Cookie Policy should be considered in conjunction with our Privacy Policy and Terms and Conditions.</p>
                            <p >By interacting with IQ Labs's website, you consent to our use of cookies in accordance with this Cookie Policy.</p>
                            <h3 >General Information</h3>
                            <p >
                                If you prefer not to allow cookies on your device, you have the option to adjust your internet browser’s settings to reject some or all cookies and to alert you when a cookie is set. However, doing so may affect your ability to use or
                                access certain parts of the website. For specifics on adjusting your browser settings, refer to the browser’s ‘help’, ‘tool’, or ‘edit’ sections.
                            </p>
                            <p >
                                Should you wish to delete cookies that are already stored on your device, this can be done manually at any time. Keep in mind, that this will not prevent IQ Labs from setting new cookies on your device unless you adjust your browser
                                settings accordingly.
                            </p>
                            <p >For managing and blocking cookies, consult the below guides depending on your browser:</p>
                            <ul >
                                <li >
                                    <p>
                                        <a
                                            href="https://support.microsoft.com/en-us/windows/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use-168dab11-0753-043d-7c16-ede5947fc64d"

                                            rel="noopener noreferrer nofollow"
                                        >
                                            Microsoft Edge
                                        </a>
                                    </p>
                                </li>
                                <li >
                                    <p><a href="https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox" rel="noopener noreferrer nofollow">Firefox</a></p>
                                </li>
                                <li >
                                    <p><a href="https://support.google.com/chrome/answer/95647" rel="noopener noreferrer nofollow">Chrome</a></p>
                                </li>
                                <li >
                                    <p><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" rel="noopener noreferrer nofollow">Safari</a></p>
                                </li>
                                <li>
                                    <p><a href="https://help.opera.com/en/latest/web-preferences/" rel="noopener noreferrer nofollow">Opera</a></p>
                                </li>
                            </ul>
                            <p>Mobile users can manage cookies through their device settings:</p>
                            <ul>
                                <li>
                                    <p>For Android, refer to <a href="https://support.google.com/accounts/answer/32050" rel="noopener noreferrer nofollow">Google’s Support</a>.</p>
                                </li>
                                <li>
                                    <p>For iOS, visit <a href="https://support.apple.com/en-us/HT201265" rel="noopener noreferrer nofollow">Apple Support</a>.</p>
                                </li>
                            </ul>
                            <h3>Cookies Utilized by IQ Labs</h3>
                            <p>IQ Labs uses several cookies essential for website functionality, security, performance analytics, and enhancing user experience including, but not limited to:</p>
                            <ul>
                                <li >
                                    <p><strong>Type</strong>: Essential/Security/Analytics</p>
                                </li>
                                <li >
                                    <p><strong>Duration</strong>: Session/Persistent</p>
                                </li>
                                <li >
                                    <p><strong>Purpose</strong>: Ensure website functionality, security, and gather analytics to improve our services.</p>
                                </li>
                            </ul>
                            <p >
                                We engage Google Analytics to better understand how you interact with our site and to improve your user experience. For more detailed information, review
                                <a href="https://policies.google.com/privacy" rel="noopener noreferrer nofollow">Google's Privacy Policy</a>.
                            </p>
                            <h3 >Contact Us</h3>
                            <p >
                                For any questions or if you seek clarification regarding our Cookie Policy or how we handle your data, kindly reach out via our <a href="" rel="noopener noreferrer nofollow">contact page</a>.
                            </p>

                        </div>

                    </div>
                </div>
            </Main>

            <Footer />

        </>
    );
}

export default Cookies;