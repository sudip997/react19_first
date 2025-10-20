export const EventProps = () => {
    const handleWelcomeUser = (user) => {
        alert(`Hey ${user}, Welcome`);
    };

    const handleHover = () => {
        alert(`Hey , Thanks for hovering me...`);
    };

    return (
        <>
            <WelcomeUser
                sss={() => handleWelcomeUser("Alice")}
                mouseEnter={handleHover}
            />
        </>
    );
};

const WelcomeUser = (props) => {
    const { sss, mouseEnter } = props;
    const handleGreeting = () => {
        console.log("Hi, Welcome");
        sss();
    };
    return (
        <>
            <button onClick={sss}>Click</button>
            <button onMouseEnter={mouseEnter}>Hover Me</button>
            <button onClick={handleGreeting}>Greeting</button>
        </>
    );
};
