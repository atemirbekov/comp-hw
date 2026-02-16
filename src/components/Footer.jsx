import React from "react";
import logo from "../assets/logo.svg";
import twit from "../assets/tw.svg";
import insta from "../assets/in.svg";
import faceb from "../assets/fb.svg";
import rarr from "../assets/ra.svg";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "48px 155px 32.02px",
        color: "#1F1F1F",
      }}
    >
      <div
        style={{
          marginBottom: "64px",
          display: "flex",
          gap: "16px",
          height: "216px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: "2",
            textAlign: "start",
            gap: "20px",
          }}
        >
          <img src={logo} alt="logo" width={135} height={47} />
          <div
            style={{
              fontSize: "14px",
              lineHeight: "19.6px",
              letterSpacing: "0.2px",
            }}
          >
            <p>
              Built by{" "}
              <a
                href="#nikolaiBain"
                style={{ textDecoration: "none", color: "#0070A0" }}
              >
                Nikolai Bain
              </a>
              .
            </p>
            <p>
              Powered by{" "}
              <a
                href="#webflow"
                style={{ textDecoration: "none", color: "#0070A0" }}
              >
                Webflow
              </a>
              .
            </p>
          </div>
        </div>
        <div style={{ flex: "1", textAlign: "start" }}>
          <p
            style={{
              marginBottom: "16px",
              fontSize: "15px",
              lineHeight: "24px",
              letterSpacing: "0.2px",
            }}
          >
            Info
          </p>
          <ul
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              listStyle: "none",
              fontSize: "13px",
              lineHeight: "20px",
              letterSpacing: "0.2px",
            }}
          >
            <li>
              <a
                href="#features"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#blog"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#support"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Support
              </a>
            </li>
            <li>
              <a
                href="#terms"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Terms & Conditions
              </a>
            </li>
            <li>
              <a
                href="#privacy"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        <div style={{ flex: "1", textAlign: "start" }}>
          <p
            style={{
              marginBottom: "16px",
              fontSize: "15px",
              lineHeight: "24px",
              letterSpacing: "0.2px",
            }}
          >
            Admin
          </p>
          <ul
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              listStyle: "none",
              fontSize: "13px",
              lineHeight: "20px",
              letterSpacing: "0.2px",
            }}
          >
            <li>
              <a
                href="#style"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Style Guide
              </a>
            </li>
            <li>
              <a
                href="#licenses"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Licenses
              </a>
            </li>
            <li>
              <a
                href="#instructions"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Instructions
              </a>
            </li>
            <li>
              <a
                href="#changelog"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Changelog
              </a>
            </li>
            <li>
              <a
                href="#password"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                Password
              </a>
            </li>
            <li>
              <a
                href="#404"
                style={{ textDecoration: "none", color: "#626A72" }}
              >
                404
              </a>
            </li>
          </ul>
        </div>
        <div style={{ flex: "1", textAlign: "start" }}>
          <p
            style={{
              marginBottom: "12px",
              fontSize: "15px",
              lineHeight: "24px",
              letterSpacing: "0.2px",
            }}
          >
            Newsletter
          </p>
          <p
            style={{
              maxWidth: "200px",
              marginBottom: "16px",
              letterSpacing: "0.2px",
            }}
          >
            Sign up for the latest news, company insights, and Whirl updates.
          </p>
          <div className="inputWrapper" style={{ display: "flex" }}>
            <input
              style={{
                padding: "17px 0  7px 15px",
                height: "44px",
                border: "none",
                flex: "1",
                fontSize: "13px",
                lineHeight: "20px",
                letterSpacing: "0.2px",
              }}
              id="email"
              className="emailInput"
              type="email"
              placeholder="Your email"
              autoComplete="email"
            />
            <img
              src={rarr}
              alt="right arrow"
              style={{
                cursor: "pointer",
                transform: "translateX(11px)",
              }}
            />
          </div>
          <hr />
        </div>
      </div>
      <hr
        style={{
          marginBottom: "36px",
          border: "none",
          height: "1px",
          backgroundColor: "#C2CDD8",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          height: "35px",
        }}
      >
        <div>
          <p
            style={{
              margin: "0",
              fontSize: "13px",
              lineHeight: "19.6px",
              letterSpacing: "0.2px",
            }}
          >
            © 2022 Whirl. All Rights Reserved. Illustrations by{" "}
            <a
              href="#streamline"
              style={{ textDecoration: "none", color: "#0070A0" }}
            >
              Streamline
            </a>
            .
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <img src={twit} alt="twitter" />
          <img src={insta} alt="instagram" />
          <img src={faceb} alt="facebook" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
