import style from '../Style/Components/Questions.module.scss';
import QuestionsUI from  './UIKIT/QuestionsUI.component';

const Questions = () => {

    const answers = [
        {
            title: 'How long does the IQ test take?',
            answer: 'On average, it takes 10-20 minutes to complete the test. For maximum accuracy, finish in one sitting without interruptions. Most users report the time investment is well worth the valuable insights they gain about their cognitive abilities.'
        },
        {
            title: 'Can I access IQ Labs on multiple devices?',
            answer: 'Yes! Your subscription works seamlessly across all devices—smartphones, tablets, and computers. Your progress automatically syncs everywhere, giving you the flexibility to enhance your cognitive skills whenever and wherever it\'s convenient.'
        },
        {
            title: 'What if I\'m not satisfied with the program?',
            answer: 'While most users find significant value in IQ Labs, we understand that every experience is unique. If you\'re not completely satisfied or encounter technical issues, please check our Refund Policy to see if you qualify for available options. '
        },
        {
            title: 'Is my data secure?',
            answer: 'Absolutely. We adhere to strict PCI-DSS standards to protect your information. Your privacy is our priority—we never share your personal data with third parties. More details in our Privacy Policy.'
        }
    ]

    return (
        <>
            <div className={style['Questions']}>
                <div className={style['Questions_wrap']}>
                    <h3>Frequently Asked Questions</h3>

                    <div className={style['Questions_wrap_cont']}>

                        {answers.map((e, i) => <QuestionsUI title={e.title} answer={e.answer} border={i + 1 != answers.length}/>)}
                        
                    </div>

                </div>
            </div>
        </>
    );
}

export default Questions;