import React from "react";
import logo from "../assets/logo.svg";

function Header() {
  return (
    <header
      style={{
        marginInline: "105px",
        paddingInline: "50px",
        display: "flex",
        alignItems: "center",
        gap: "24px",
        height: "75px",
        fontSize: "15px",
        lineHeight: "24px",
        letterSpacing: "0.2px",
      }}
    >
      <img src={logo} alt="logo" />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flex: "1",
        }}
      >
        <nav
          style={{
            paddingInline: "12px",
            display: "flex",
            gap: "24px",
            alignItems: "center",
          }}
        >
          <a
            style={{ color: "#33383F", textDecoration: "none" }}
            href="#features"
          >
            Features
          </a>
          <a
            style={{ color: "#33383F", textDecoration: "none" }}
            href="#pricing"
          >
            Pricing
          </a>
          <a
            style={{ color: "#33383F", textDecoration: "none" }}
            href="#integrations"
          >
            Integrations
          </a>
          <a style={{ color: "#33383F", textDecoration: "none" }} href="#learn">
            Learn
          </a>
        </nav>
        <div style={{ display: "flex", gap: "11px" }}>
          <button
            style={{
              padding: "6px 20px",
              fontSize: "inherit",
              lineHeight: "inherit",
              border: "none",
              color: "#0070A0",
              backgroundColor: "transparent",
              cursor: "pointer",
            }}
          >
            Sign in
          </button>
          <button
            style={{
              padding: "6px 20px",
              fontSize: "inherit",
              lineHeight: "inherit",
              border: "none",
              color: "#FFFFFF",
              backgroundColor: "#0070A0",
              cursor: "pointer",
            }}
          >
            Book a demo
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
