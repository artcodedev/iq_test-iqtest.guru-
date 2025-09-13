import Footer from "../Components/Footer.component";
import Header from "../Components/Header.component";
import HeaderQI from "../Components/HeaderIQ.component";
import Main from "../Components/Main.componet";
import PersonalIQReport from '../Components/PersonalIQReport.component';
import LearnHowTo from '../Components/LearnHowTo.component';
import ResultsThatInspireUs from '../Components/ResultsThatInspireUs.componnt';
import MainResult from '../Components/MainResult.component';
import HeaderResultTimer from '../Components/HeaderResultTimer.component';
import FrequentlyAskedQuestions from '../Components/FrequentlyAskedQuestions.component';
import PaymentBlock from '../Components/PaymentBlock.component';
import { useEffect } from "react";


const Checkout = () => {
    useEffect(() => {
        if (typeof window.ym === 'function') {
            window.ym(101636861, 'reachGoal', '5_Started_Purchase');
        }
    }, []);
    return (
        <>

            <HeaderQI />
            <Header showMenu={false} time={false} size={false} minutes={0} seconds={0} email={true} border={true} />

            <HeaderResultTimer />

            <Main>

                <MainResult />

                <PaymentBlock />

                <PersonalIQReport />

                <LearnHowTo />

                <ResultsThatInspireUs />

                <FrequentlyAskedQuestions />

                <Footer />
            </Main>
        </>
    );
}

export default Checkout;