import React, { Component } from "react";
import tasks from "../assets/tasks.png";
import srarr from "../assets/sra.svg";
import focfox from "../assets/ff.svg";
import nointe from "../assets/nit.svg";
import optim from "../assets/opt.svg";
import card from "../assets/cd.svg";
import light from "../assets/lt.svg";
import bill from "../assets/bl.svg";
import fine from "../assets/fn.svg";
import darr from "../assets/da.svg";
import pc from "../assets/pc.png";
import pin from "../assets/pin.svg";
import emote from "../assets/emote.svg";
import mail from "../assets/mail.svg";
import power from "../assets/power.svg";
import magnify from "../assets/magnify.svg";
import graph from "../assets/graph.svg";
import tick from "../assets/tick.svg";
import research from "../assets/research.png";
import share from "../assets/share.svg";
import thunder from "../assets/thunder.svg";
import thumb from "../assets/thumb.svg";
import exclamate from "../assets/exclamate.svg";
import phone from "../assets/phone.png";
import group from "../assets/group.png";
import invest from "../assets/invest.png";
import tick2 from "../assets/tick2.svg";

function Main() {
  return (
    <main
      style={{
        color: "#1F1F1F",
        letterSpacing: "0.2px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          height: "584px",
          padding: "70px 155px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            textAlign: "start",
            marginTop: "56.28px",
          }}
        >
          <h1
            style={{
              maxWidth: "485px",
              fontFamily: "Fraunces, sans-serif",
              marginBottom: "21px",
              fontWeight: "400",
              fontSize: "58px",
              lineHeight: "63.8px",
            }}
          >
            Your everyday tasks, automated.
          </h1>
          <p
            style={{
              maxWidth: "351px",
              marginBottom: "32px",
              fontSize: "20px",
              lineHeight: "30px",
            }}
          >
            Whirl lets you design and streamline your everyday tasks and
            workflows in just a few clicks.
          </p>
          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "17px",
              lineHeight: "27px",
            }}
          >
            <button
              style={{
                padding: "8px 32px",
                fontSize: "inherit",
                lineHeight: "inherit",
                letterSpacing: "inherit",
                border: "none",
                color: "#FFFFFF",
                backgroundColor: "#0070A0",
                cursor: "pointer",
              }}
            >
              Book a demo
            </button>
            <div
              style={{
                display: "flex",
                paddingBlock: "8px",
                gap: "5px",
                alignItems: "center",
              }}
            >
              <button
                style={{
                  fontSize: "inherit",
                  lineHeight: "inherit",
                  letterSpacing: "inherit",
                  border: "none",
                  color: "#0070A0",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                }}
              >
                Learn more
              </button>
              <img
                src={srarr}
                alt="right arrow"
                style={{
                  cursor: "pointer",
                }}
              />
            </div>
          </div>
        </div>
        <img src={tasks} alt="tasks" width={452} height={422} />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "23.58px",
          margin: "39.58px 105px 0",
          paddingInline: "50px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            marginTop: "0.42px",
            height: "37px",
            fontSize: "24px",
            lineHeight: "37.5px",
          }}
        >
          Trusted by 50,000+ companies
        </p>
        <div
          style={{
            height: "35.81px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "60px",
          }}
        >
          <img src={focfox} alt="focusFox" />
          <img src={nointe} alt="nowInTech" />
          <img src={optim} alt="optimer" />
          <img src={card} alt="carded" />
        </div>
      </div>

      <div
        style={{
          margin: "160px 155px 119.61px",
          textAlign: "start",
          display: "grid",
          gridTemplateColumns: "repeat(3, auto)",
          columnGap: "32px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "32px 32px 40px",
            backgroundColor: "#FAEA73",
          }}
        >
          <img
            src={light}
            alt="lightning"
            style={{ width: "55px", marginBottom: "8px" }}
          />
          <h2
            style={{
              height: "32px",
              fontFamily: "Fraunces, sans-serif",
              fontSize: "25px",
              lineHeight: "31.3px",
              marginBottom: "11px",
              fontWeight: "normal",
            }}
          >
            Fast. Really fast.
          </h2>
          <p style={{ width: "291px", fontSize: "15px", lineHeight: "24px" }}>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "32px 32px 40px",
            backgroundColor: "#CCEFF6",
          }}
        >
          <img
            src={bill}
            alt="money"
            style={{ width: "55px", marginBottom: "8px" }}
          />
          <h2
            style={{
              height: "32px",
              fontFamily: "Fraunces, sans-serif",
              fontSize: "25px",
              lineHeight: "31.3px",
              marginBottom: "11px",
              fontWeight: "normal",
            }}
          >
            More bang for buck.
          </h2>
          <p style={{ width: "291px", fontSize: "15px", lineHeight: "24px" }}>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "32px 32px 40px",
            backgroundColor: "#F7CEDC",
          }}
        >
          <img
            src={fine}
            alt="gesture"
            style={{ width: "55px", marginBottom: "8px" }}
          />
          <h2
            style={{
              height: "32px",
              fontFamily: "Fraunces, sans-serif",
              fontSize: "25px",
              lineHeight: "31.3px",
              marginBottom: "11px",
              fontWeight: "normal",
            }}
          >
            Safe and secure.
          </h2>
          <p style={{ width: "291px", fontSize: "15px", lineHeight: "24px" }}>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "34px",
          padding: "80px 105px",
          backgroundColor: " #F7F9FA",
        }}
      >
        <h2
          style={{
            height: "100px",
            maxWidth: "629px",
            fontFamily: "Fraunces, sans-serif",
            fontWeight: "normal",
            fontSize: "42px",
            lineHeight: "50.4px",
            textAlign: "start",
          }}
        >
          We will take care of everything,{" "}
          <span
            style={{
              display: "inline-block",
              height: "51px",
              maxWidth: "573px",
              fontFamily: "Fraunces, sans-serif",
              fontWeight: "normal",
              fontSize: "39px",
              lineHeight: "50.4px",
              letterSpacing: "0.5px",
            }}
          >
            so you can get back to relaxing.
          </span>
        </h2>
        <div
          style={{
            marginRight: "60px",
            height: "400px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "start",
          }}
        >
          <div
            style={{ height: "345px", width: "486px", paddingInline: "18px" }}
          >
            <hr
              style={{
                border: "none",
                height: "1px",
                backgroundColor: "#C2CDD8",
              }}
            />
            <div
              style={{
                padding: "17px 16px 8px 12px",
                display: "flex",
                alignItems: "start",
              }}
            >
              <img style={{ marginRight: "16px" }} src={pin} alt="pin" />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <p
                  style={{
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "21px",
                    lineHeight: "25.2px",
                  }}
                >
                  Anti-loss technology
                </p>
                <p style={{ marginBottom: "16px" }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
              <img
                style={{ marginTop: "10px", cursor: "pointer" }}
                src={darr}
                alt="down arrow"
              />
            </div>
            <hr
              style={{
                border: "none",
                height: "1px",
                backgroundColor: "#C2CDD8",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "16px",
                padding: "16px 16px 8px 12px",
              }}
            >
              <img src={emote} alt="emote" height={32} />
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p
                  style={{
                    height: "38px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "20px",
                    lineHeight: "25.2px",
                    color: "#626A72",
                  }}
                >
                  Exchange easily
                </p>
                <img
                  style={{ cursor: "pointer" }}
                  src={darr}
                  alt="down arrow"
                  width={18}
                />
              </div>
            </div>
            <hr
              style={{
                border: "none",
                height: "1px",
                backgroundColor: "#C2CDD8",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "16px",
                padding: "16px 16px 8px 12px",
              }}
            >
              <img src={mail} alt="mail" height={32} />
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p
                  style={{
                    height: "38px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "20px",
                    lineHeight: "25.2px",
                    color: "#626A72",
                  }}
                >
                  Fully encrypted
                </p>
                <img
                  style={{ cursor: "pointer" }}
                  src={darr}
                  alt="down arrow"
                />
              </div>
            </div>
            <hr
              style={{
                border: "none",
                height: "1px",
                backgroundColor: "#C2CDD8",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "16px",
                padding: "16px 16px 9px 12px",
              }}
            >
              <img src={power} alt="power" height={32} />
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p
                  style={{
                    height: "38px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "20px",
                    lineHeight: "25.2px",
                    color: "#626A72",
                  }}
                >
                  Plenty of options
                </p>
                <img
                  style={{ cursor: "pointer" }}
                  src={darr}
                  alt="down arrow"
                />
              </div>
            </div>
            <hr
              style={{
                border: "none",
                height: "1px",
                backgroundColor: "#C2CDD8",
              }}
            />
          </div>
          <img src={pc} alt="pc" width={481} />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "98px",
          padding: "120px 155px",
        }}
      >
        <div style={{ minWidth: "300px", textAlign: "start", height: "218px" }}>
          <h2
            style={{
              maxWidth: "263px",
              fontFamily: "Fraunces, sans-serif",
              fontWeight: "normal",
              fontSize: "42px",
              lineHeight: "50.4px",
            }}
          >
            What's Whirl{" "}
            <span style={{ fontFamily: "Fraunces, sans-serif" }}>
              all about?
            </span>
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            flex: "1",
            gap: "32px",
            textAlign: "start",
            alignItems: "end",
          }}
        >
          <div style={{ flex: "1", paddingBottom: "16.39px" }}>
            <p
              style={{
                fontFamily: "Fraunces, sans-serif",
                marginBottom: "11px",
                fontSize: "25px",
                lineHeight: "31.25px",
              }}
            >
              All on one place.
            </p>
            <p
              style={{
                maxWidth: "215px",
                fontSize: "15px",
                lineHeight: "24px",
              }}
            >
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div
            style={{
              flex: "1",
              paddingBottom: "16.37px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              style={{ margin: "0.39px 0 8px" }}
              src={magnify}
              alt="magnify"
              width={55}
            />
            <p
              style={{
                fontFamily: "Fraunces, sans-serif",
                marginBottom: "11px",
                fontSize: "25px",
                lineHeight: "31.25px",
              }}
            >
              Get daily alerts.
            </p>
            <p
              style={{
                maxWidth: "221px",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </p>
          </div>
          <div
            style={{
              flex: "1",
              paddingBottom: "16.37px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              style={{ margin: "0.39px 0 8px" }}
              src={graph}
              alt="graph"
              width={55}
            />
            <p
              style={{
                fontFamily: "Fraunces, sans-serif",
                marginBottom: "11px",
                fontSize: "25px",
                lineHeight: "31.25px",
              }}
            >
              Safe and secure.
            </p>
            <p
              style={{
                maxWidth: "215px",
                fontSize: "15px",
                lineHeight: "24px",
              }}
            >
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          paddingInline: "155px",
          height: "550px",
          backgroundColor: "#0070A0",
        }}
      >
        <div
          style={{
            height: "390px",
            flex: "1",
            display: "flex",
            alignItems: "start",
            textAlign: "start",
            justifyContent: "space-between",
            backgroundColor: "#0070A0",
          }}
        >
          <img
            style={{ marginLeft: "60px" }}
            src={research}
            alt="research"
            width={382}
          />
          <div
            style={{
              width: "501px",
              height: "389px",
              color: "#FFFFFF",
            }}
          >
            <h2
              style={{
                marginBottom: "18px",
                fontFamily: "Fraunces, sans-serif",
                fontWeight: "normal",
                fontSize: "42px",
                lineHeight: "50.4px",
              }}
            >
              Set, forget, and then track.
            </h2>
            <p style={{ fontSize: "18px", lineHeight: "27px" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div
              style={{
                margin: "20px 0 16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  lineHeight: "21.6px",
                }}
              >
                <img src={tick} alt="tick" />
                <p>Understand your options</p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  lineHeight: "21.6px",
                }}
              >
                <img src={tick} alt="tick" />
                <p>No lock-ins</p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  lineHeight: "21.6px",
                }}
              >
                <img src={tick} alt="tick" />
                <p>You own the shares</p>
              </div>
            </div>
            <button
              style={{
                padding: "8px 32px",
                fontSize: "17px",
                lineHeight: "27px",
                letterSpacing: "inherit",
                border: "none",
                color: "#FFFFFF",
                backgroundColor: "transparent",
                cursor: "pointer",
              }}
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: "120px 105px", textAlign: "start" }}>
        <div
          style={{
            paddingInline: "50px",
            height: "408px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            <p
              style={{
                fontFamily: "Fraunces, sans-serif",
                fontSize: "42px",
                lineHeight: "50.4px",
              }}
            >
              Your tasks, automated.
            </p>
            <p style={{ width: "643px", fontSize: "18px", lineHeight: "27px" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div style={{ display: "flex", height: "218px", gap: "64px" }}>
            <div
              style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={share}
                alt="power"
                style={{
                  width: "55px",
                  height: "56px",
                  objectFit: "contain",
                  marginBottom: "7px",
                }}
              />
              <p
                style={{
                  fontFamily: "Fraunces, sans-serif",
                  fontSize: "25px",
                  lineHeight: "31.25px",
                  marginBottom: "11px",
                }}
              >
                Learn your options.
              </p>
              <p style={{}}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor.
              </p>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={thunder}
                alt="thunder"
                style={{
                  width: "55px",
                  height: "56px",
                  objectFit: "contain",
                  marginBottom: "7px",
                }}
              />
              <p
                style={{
                  fontFamily: "Fraunces, sans-serif",
                  fontSize: "25px",
                  lineHeight: "31.25px",
                  marginBottom: "11px",
                }}
              >
                Stay informed.
              </p>
              <p style={{ fontSize: "15px" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et doloretro.
              </p>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={thumb}
                alt="thumb"
                style={{
                  width: "59px",
                  height: "56px",
                  objectFit: "contain",
                  marginBottom: "7px",
                }}
              />
              <p
                style={{
                  fontFamily: "Fraunces, sans-serif",
                  fontSize: "25px",
                  lineHeight: "31.25px",
                  marginBottom: "11px",
                }}
              >
                Automate it all.
              </p>
              <p style={{ maxWidth: "221px", fontSize: "14px" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor ipsum.
              </p>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={exclamate}
                alt="exclamate"
                style={{
                  width: "50px",
                  height: "56px",
                  objectFit: "contain",
                  marginBottom: "7px",
                }}
              />
              <p
                style={{
                  fontFamily: "Fraunces, sans-serif",
                  fontSize: "25px",
                  lineHeight: "31.25px",
                  marginBottom: "11px",
                }}
              >
                Stay informed.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod incididunt ut labore et consectetur.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "80px 105px",
          backgroundColor: "#F7F9FA",
        }}
      >
        <div
          style={{
            paddingInline: "50px",
            height: "587px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
            textAlign: "start",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "68px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontFamily: "Fraunces, sans-serif",
                marginBottom: "17px",
                fontSize: "42px",
                lineHeight: "50.4px",
              }}
            >
              Get smarter, with our blog.
            </p>
            <button
              style={{
                marginBottom: "11.72px",
                padding: "8px 32px",
                fontSize: "17px",
                lineHeight: "27px",
                letterSpacing: "0.2px",
                border: "none",
                color: "#0070A0",
                backgroundColor: "transparent",
                cursor: "pointer",
              }}
            >
              See All Posts
            </button>
          </div>
          <div
            style={{
              height: "486.62px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                marginRight: "32px",
                flex: "1",
                display: "flex",
                flexDirection: "column",
                width: "355px",
              }}
            >
              <img src={phone} alt="phone" />
              <div
                style={{
                  padding: "25px 24px",
                  height: "249px",
                  backgroundColor: "#fff",
                }}
              >
                <p
                  style={{
                    marginBottom: "8px",
                    display: "inline-block",
                    padding: "2px 12px 4px",
                    backgroundColor: "#E6F7FF",
                    color: "#2C90C9",
                    fontSize: "12px",
                    lineHeight: "16px",
                    letterSpacing: "0.4px",
                  }}
                >
                  Improvements
                </p>
                <p
                  style={{
                    marginBottom: "11px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "25px",
                    lineHeight: "31.25px",
                  }}
                >
                  Automating Daily Tasks from Your Phone
                </p>
                <p
                  style={{
                    marginBottom: "16px",
                    fontSize: "14px",
                    lineHeight: "19.6px",
                  }}
                >
                  Dicta nihil ratione corrupti. Aut dolorem dolores omnis
                  laboriosam ratione sequi. Provident ad sed velit. Est ea ab.
                </p>
                <p style={{ fontSize: "12px", lineHeight: "19.6px" }}>
                  April 24, 2022
                </p>
              </div>
            </div>
            <div
              style={{
                marginRight: "33px",
                flex: "1",
                display: "flex",
                flexDirection: "column",
                width: "355px",
              }}
            >
              <img src={group} alt="group" />
              <div
                style={{
                  padding: "25px 24px",
                  height: "249px",
                  backgroundColor: "#fff",
                }}
              >
                <p
                  style={{
                    marginBottom: "8px",
                    display: "inline-block",
                    padding: "2px 12px 4px",
                    backgroundColor: "#E6F7FF",
                    color: "#2C90C9",
                    fontSize: "12px",
                    lineHeight: "16px",
                    letterSpacing: "0.4px",
                  }}
                >
                  Tips & Tricks
                </p>
                <p
                  style={{
                    marginBottom: "11px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "25px",
                    lineHeight: "31.25px",
                  }}
                >
                  Can You Automate Group Learning?
                </p>
                <p
                  style={{
                    marginBottom: "16px",
                    fontSize: "14px",
                    lineHeight: "19.6px",
                  }}
                >
                  Dicta nihil ratione corrupti. Aut dolorem dolores omnis
                  laboriosam ratione sequi. Provident ad sed velit. Est ea ab.
                </p>
                <p style={{ fontSize: "12px", lineHeight: "19.6px" }}>
                  April 24, 2022
                </p>
              </div>
            </div>
            <div
              style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
                width: "355px",
              }}
            >
              <img src={invest} alt="invest" />
              <div
                style={{
                  padding: "25px 24px",
                  height: "249px",
                  backgroundColor: "#fff",
                }}
              >
                <p
                  style={{
                    marginBottom: "8px",
                    display: "inline-block",
                    padding: "2px 12px 4px",
                    backgroundColor: "#E6F7FF",
                    color: "#2C90C9",
                    fontSize: "12px",
                    lineHeight: "16px",
                    letterSpacing: "0.4px",
                  }}
                >
                  News
                </p>
                <p
                  style={{
                    maxWidth: "293px",
                    marginBottom: "11px",
                    fontFamily: "Fraunces, sans-serif",
                    fontSize: "25px",
                    lineHeight: "31.25px",
                  }}
                >
                  Our $3,000,000 B Round Investors
                </p>
                <p
                  style={{
                    marginBottom: "16px",
                    fontSize: "14px",
                    lineHeight: "19.6px",
                  }}
                >
                  Eos ipsum et est quis neque cum. Quis autem est eligendi amet
                  animi eaque. Itaque minus illo delectus vel vitae dolores
                  minus.
                </p>
                <p style={{ fontSize: "12px", lineHeight: "19.6px" }}>
                  April 24, 2022
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          textAlign: "start",
          height: "370px",
          margin: "80px 155px",
          padding: "64px 0 48px 64px",
          backgroundColor: "#E6F7FF",
        }}
      >
        <p
          style={{
            height: "51px",
            fontFamily: "Fraunces, sans-serif",
            fontSize: "42px",
            lineHeight: "50.4px",
            marginBottom: "18px",
          }}
        >
          Get started with Whirl
        </p>
        <p
          style={{
            maxWidth: "481px",
            fontSize: "18px",
            lineHeight: "27px",
            marginBottom: "36px",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt.
        </p>
        <button
          style={{
            marginBottom: "11.98px",
            width: "174px",
            padding: "8px 32px",
            fontSize: "17px",
            lineHeight: "27px",
            letterSpacing: "0.2px",
            border: "none",
            color: "#FFFFFF",
            backgroundColor: "#0070A0",
            cursor: "pointer",
          }}
        >
          Book a demo
        </button>
        <div
          style={{
            display: "flex",
            gap: "32px",
            height: "37px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              paddingLeft: "3px",
              display: "flex",
              gap: "3px",
              height: "21px",
              alignItems: "center",
            }}
          >
            <img src={tick2} alt="tick" />
            <p
              style={{
                width: "108px",
                fontSize: "13px",
                lineHeight: "21px",
                color: "#626A72",
              }}
            >
              Free 30-day trial
            </p>
          </div>
          <div
            style={{
              paddingLeft: "3px",
              display: "flex",
              gap: "3px",
              height: "21px",
              alignItems: "center",
            }}
          >
            <img src={tick2} alt="tick" />
            <p
              style={{
                width: "154px",
                fontSize: "13px",
                lineHeight: "21px",
                color: "#626A72",
              }}
            >
              No credit-card required
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;
