import x from "./logo/x.png";
import LinkedIn from "./logo/LinkedIn.png";
import instagram from "./logo/instagram.png";
import telegram from "./logo/telegram.png";
import aparat from "./logo/aparat.png";
import cra from "./logo/195_1.svg";
import enamad from "./logo/logo.png";

function Footer() {
  return (
    <div className="parent">
      <div className=" footers , Bluefooters "></div>
      <div className="footers , whitfooters">
        <div className="logoes">
          <a href="https://twitter.com/shatelmobile" target="_blank">
            <img src={x} />
          </a>
          <a
            href="https://www.linkedin.com/company/shatel-mobile"
            target="_blank"
          >
            <img src={LinkedIn}></img>
          </a>
          <a href="http://instagram.com/shatel_mobile" target="_blank">
            <img src={instagram} />
          </a>
          <a href="https://t.me/shatelmobile" target="_blank">
            <img src={telegram} />
          </a>
          <a href="https://www.aparat.com/shatelmobile" target="_blank">
            <img src={aparat} />
          </a>
        </div>
        <div className="useful-links">
          <ul>
            <li>
              <a
                href="https://shatelmobile.ir/%D8%AC%D8%B4%D9%86%D9%88%D8%A7%D8%B1%D9%87-%D9%87%D8%A7%DB%8C-%D8%B4%D8%A7%D8%AA%D9%84-%D9%85%D9%88%D8%A8%D8%A7%DB%8C%D9%84%DB%8C/"
                target="_blank"
              >
                جشنواره
              </a>
            </li>
            <li>
              <a href="https://shatelmobile.ir/faq-simcard/" target="_blank">
                سوالات متداول 
              </a>
            </li>
            <li>
              <a
                href="https://shatelmobile.ir/%D8%B5%D8%AF%D8%A7%DB%8C-%D9%85%D8%B4%D8%AA%D8%B1%DB%8C/"
                target="_blank"
              >
                صدای مشتری
              </a>
            </li>
            <li>
              <a href="https://shatelmobile.ir/news/" target="_blank">
                اخبار
              </a>
            </li>
          </ul>
        </div>
        <div className="wrapper">
                    <div className="use-link">
            <a href="https://trustseal.enamad.ir/?id=421658&Code=f1yZox3LRMwSrji87zD9jiNl3C67pDLR"
              target="_blank"
            >
              <img src={enamad} className="image-wrapper" />
            </a>
          </div>

          <div className="use-link">
            <a href="https://195.cra.ir/ " target="_blank">
              <img src={cra} className="image-wrapper" />
            </a>
          </div>
        </div>
        <div className="textFooter">
        <p>شاتل موبایل اولین اپراتور ارائه دهنده سیم‌کارت هوشمند در ایران </p>
        <p className="txtFooter">
          شرکت توسعه ارتباطات همراه شاتل با نام تجاری شاتل‌موبایل؛ عضو جدید
          خانواده بزرگ شاتل است. این برند به عنوان نخستین اپراتور نسل جدید خدمات
          تلفن همراه کشور وارد بازار خدمات ارتباطی همراه می‌شود.
        </p>
        <p className="copyright">
        © کپی رایت 2025 - شرکت توسعه ارتباطات همراه شاتل - شماره پروانه
        ۱۳-۱۰۰-۱۰۰
        </p>
      </div>
      </div>
    </div>
  );
}

export default Footer;
