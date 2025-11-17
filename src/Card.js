import { useState } from "react";

function Card() {
  let [customize, setCustomize] = useState({
    colour1: "blue",
    colour2: "white",
    colour3: "black",
    radius: "0",
    fontsizeUpdated: "18px",
  });
  let [data, setData] = useState({
    fullname: "John Doe",
    role: "software engineer",
    email: "johndoe@gmail.com",
    phoneno: "1234567891",
    address: "Avenue",
    skill1: "react js",
    skill2: "node js",
    skill3: "mangodb",
    skill4: "express.js",
  });
  function handleChange(event) {
    let name = event.target.name;
    let value = event.target.value;
    console.log(name + value);
    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  }
  function handleCustomize(event) {
    let name = event.target.name;
    let value = event.target.value;
    setCustomize((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  }
  return (
    <div id="hero">
      <div id="forminput">
        <form action="http://localhost:5000/user/save" method="POST">
          <input
            type="text"
            name="fullname"
            id="fullname"
            placeholder="enter your full name"
            value={data.fullname}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="role"
            id="role"
            placeholder="enter your role"
            value={data.role}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="email"
            id="email"
            placeholder="enter your email address"
            value={data.email}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="phoneno"
            id="phoneno"
            placeholder="enter your mobile no"
            value={data.phoneno}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="address"
            id="address"
            placeholder="enter your address"
            value={data.address}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="skill1"
            id="skill1"
            placeholder="skill1"
            value={data.skill1}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="skill2"
            id="skill2"
            placeholder="skill2"
            value={data.skill2}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="skill3"
            id="skill3"
            placeholder="skill3"
            value={data.skill3}
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="skill4"
            id="skill4"
            placeholder="skill4"
            value={data.skill4}
            onChange={handleChange}
          ></input>
          <input
            type="color"
            name="colour1"
            id="colour1"
            value={customize.colour1}
            onChange={handleCustomize}
          ></input>
          <input
            type="color"
            name="colour2"
            id="colour2"
            value={customize.colour2}
            onChange={handleCustomize}
          ></input>
          <input
            type="color"
            name="colour3"
            id="colour3"
            value={customize.colour3}
            onChange={handleCustomize}
          ></input>
          <input
            type="range"
            min={0}
            max={150}
            onChange={handleCustomize}
            name="radius"
            value={customize.radius}
          ></input>
          <input
            type="number"
            id="fontsize"
            name="fontsize"
            placeholder="select font size"
            value={customize.fontsizeUpdated}
            onChange={handleCustomize}
          ></input>
          <button type="submit" id="submit">
            save
          </button>
        </form>
      </div>
      {/* card from here */}
      <div id="result">
        <div
          id="container"
          style={{
            color: customize.colour3,
            borderRadius: customize.radius + "px",
            background: `linear-gradient(${customize.colour1},${customize.colour2})`,
            fontSize: customize.fontsizeUpdated,
          }}
        >
          <div id="basicdetails">
            <h1>{data.fullname}</h1>
            <p>{data.role}</p>
            <hr />
          </div>
          <div id="contact">
            <div id="spamming">
              <div id="connect">
                <p>{data.email}</p>
                <p>{data.phoneno}</p>
                <p>{data.address}</p>
              </div>
              <div id="buttons">
                <button id="b">{data.skill1}</button>
                <button id="b">{data.skill2}</button>
                <br />
                <button id="b">{data.skill3}</button>
                <button id="b">{data.skill4}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Card;
// gradient
// text color
// border radius
// text alignment
// font-size
// border-top
// buttton styling
