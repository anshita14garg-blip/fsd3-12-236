const Mybutton = () => {

    let click = 0;


    function handleClick() {
        // alert("Button Clicked");
        click++;
        console.log("Button Clicked", click);
    }
  return (
    <div>
        <p>Click on the button </p>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default Mybutton;
