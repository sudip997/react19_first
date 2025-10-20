export const EventHandling = () => {
    const handleButtonClick = (event) => {
        console.log(event);
        console.log("event.target : ", event.target);
        console.log("event.type : ", event.type);

        // alert("Hey... I am onclick event");
    };

    const handleWelcomeUser = (user) => {
        console.log(`Hey ${user}, Welcome`);
    };

    return (
        <>
            {/* function components with named function */}
            <button onClick={handleButtonClick}>click me</button>
            <br />
            <br />
            <button onClick={(event) => handleButtonClick(event)}>
                click me 2
            </button>
            <br />
            <br />
            <button onClick={(event) => console.log(event)}>click me 3</button>
            <br />
            <br />
            {/* function components with inline arrow function */}
            <button onClick={() => alert("I am in inline arrow function")}>
                Inline Arrow Function
            </button>
            <br />
            <br />
            {/* passing arguments to event handlers */}
            <button onClick={() => handleWelcomeUser("Rohit")}>
                click me 5
            </button>
        </>
    );
};
