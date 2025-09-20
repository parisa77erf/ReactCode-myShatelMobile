import { Link } from "react-router-dom";
function Tabs() {
  return (
    <div className="tabs">
      <ul className="Link">
 

             <li><Link to="/">مانده بسته ها</Link></li>

             <li><Link to="/Other">خرید بسته</Link></li>
            <li><Link to="/Other">سرویس IP Static</Link></li>


           <li><Link to="/Other">مدیریت اعتبار</Link></li>

           <li><Link to="/Other">خدمات سیم کارت</Link></li>

           <li><Link to="/Other">مشخصات من</Link></li>

           <li><Link to="/Other">پشتیبانی</Link></li>

             <li><Link to="/Other">دعوت از دوستان</Link></li>

          <li><Link to="/Other">پیشنهادات ویژه</Link></li>

                  <li><Link to="/Other">خدمات اختصاصی محتوا و سرگرمی</Link></li>

      </ul>
    </div>
  );
}

export default Tabs;
