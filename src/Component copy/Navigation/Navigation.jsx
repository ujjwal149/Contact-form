import style from './Navigation.module.css';

const Navigation = () => {
    console.log(style);
    return(<>
        <nav className={`${style.navigation} container`}>
            <div className={style.logo}>
                <img src="./customer-color.png" alt="logo"/>
            </div>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
        <hr/>
        </>
    )

};


export default Navigation ;
