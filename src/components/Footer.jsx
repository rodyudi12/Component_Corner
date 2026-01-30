import './Footer.css';

function Footer({StoreInfo, ContactInfo}) {
    return(
        <div classname="footer">
            <h2> {StoreInfo} </h2>
            <p> {ContactInfo} </p>
        </div>
    )
}
export default Footer