import style from './Contact.module.css';
import Button from '../Button/Button';
import { useState } from 'react';




const ContactForm = () => {


    const [name , setName] = useState("anshu");
    const [email , setEmail] = useState("anshu@gmail.com");
    const [text , setText] = useState("anshu is a good boy."); 


    function onSubmit(event) {
        event.preventDefault();

        setName(event.target.elements.name.value);
        setEmail(event.target.elements.email.value);
        setText (event.target.elements.text.value);


    }

    return <section className={style.container}>
    <div className={style.contact_form}> 
        <div className={style.top_btn}>
            <Button text="VIA SUPPORT CHAT " icon={<img src="message-ico-32.png" alt='#'/>}/>
            <Button text="VIA CALL " icon={<img src="phone-call-32.png"alt='#'/>}/>
        </div>
            <Button  isOutline={true} text="VIA EMAIL FROM " icon={<img src="mail-ico.png" alt='logo'/>}/>
        <form onSubmit={onSubmit}>
            <div className={style.form_control}>
                <label htmlFor='name'>Name</label>
                <input type='text'  name='name'/>
            </div>
            <div className={style.form_control}>
                <label htmlFor='email'>Email</label>
                <input type='email'  name='email'/>
            </div>
            <div className={style.form_control}>
                <label htmlFor='text'>Text</label>
                <textarea   name='text' rows="6.5"/>
            </div> 
            <div 
            style={
                {display:"flex",
                justifyContent:"end",}
        }
            >
            <Button text="SUBMIT BUTTON"/>
                </div>
                <div>
                    {name + " " + email + " " + text}
                </div>
        </form>
    </div>
    <div className={style.contact_image}>
        <img src="virtual-assistant.png" alt="assistant" />
    </div>
</section>;
};
 
export default ContactForm;   