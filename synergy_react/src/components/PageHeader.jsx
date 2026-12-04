import React from "react";
import headerImg from "../assets/images/certificate/certificates.jpg";

export default function PageHeader() {
  return (
    <section className="page-header">
     <style>{`
                   /*==============================================
                       Page Header
                   ===============================================*/
                   .page-header {
                       position: relative;
                       display: block;
                       overflow: hidden;
                       z-index: 1;
                   }
           
                   .page-header__bg {
                       position: absolute;
                       top: 80px;
                       left: 0;
                       right: 0;
                       bottom: 0;
                       background-repeat: no-repeat;
                       background-size: cover;
                       background-position: center;
                       z-index: -1;
                   }
           
                   .page-header__bg::before {
                       content: "";
                       position: absolute;
                       top: 0;
                       left: 0;
                       right: 0;
                       bottom: 0;
                       background: linear-gradient(90deg, #BEE1E6 0%, rgba(190, 225, 230, 0) 100%);
                   }
           
                   .page-header__inner {
                       position: relative;
                       display: block;
                       padding: 248px 0 168px;
                       z-index: 15;
                   }
           
                   .page-header__inner h3 {
                       font-size: 40px;
                       color: var(--careon-black);
                       line-height: 40px;
                       font-weight: 500;
                       margin-left:50px;
                       margin-bottom: 18px;
                   }
           
                   .thm-breadcrumb__inner {
                       position: relative;
                       display: block;
                   }
           
                   .thm-breadcrumb {
                       position: relative;
                       display: block;
                   }
           
                   .thm-breadcrumb li {
                       position: relative;
                       display: inline-block;
                       font-size: 18px;
                       font-weight: 500;
                       line-height: 18px;
                       margin-left:50px;
                       color: var(--careon-black);
                       text-transform: capitalize;
                       transition: all 500ms ease;
                   }
           
                   .thm-breadcrumb li + li {
                       margin-left: 5px;
                   }
           
                   .thm-breadcrumb li a {
                       position: relative;
                       display: inline-block;
                       font-size: 18px;
                       font-weight: 500;
                       line-height: 18px;
                       color: var(--careon-black);
                       text-transform: capitalize;
                       transition: all 500ms ease;
                   }
           
                   .thm-breadcrumb li:hover a {
                       color: var(--careon-base);
                       opacity: 1;
                   }
           
                   .thm-breadcrumb li span {
                       font-size: 12px;
                   }
                   `}</style>
      <div
        className="page-header__bg"
        style={{ backgroundImage: `url(${headerImg})` }}
      ></div>

      <div className="containeraa">
        <div className="page-header__inner">
          <h3>Home Care Services</h3>

          <div className="thm-breadcrumb__inner">
            <ul className="thm-breadcrumb list-unstyled">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <span className="icon-arrow-left"></span>
              </li>
              <li>Home Care Services</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
