export const Profile = () => {
    return (
        <div>
            <h1>Profile Card</h1>
            <ProfileCard
                name="Alice"
                age={30}
                greetings={
                    <div>
                        <strong>Hi Alice, have a wonderful day!</strong>
                    </div>
                }
            >
                <p>Hobbies: Reading, Hiking</p>
                <button>Contact</button>
            </ProfileCard>
            <ProfileCard
                name="Bob"
                age={25}
                greetings={
                    <div>
                        <strong>Hello Bob, keep up the great work!</strong>
                    </div>
                }
            >
                <p>Hobbies: Gaming, Cooking</p>
                <button>Contact</button>
            </ProfileCard>
        </div>
    );
};

const ProfileCard = ({ name, age, greetings, children }) => {
    // const { name, age, greetings, children } = props;
    // console.log("props : ", props);

    return (
        <div>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <div>{greetings}</div>
            <div>{children}</div>
        </div>
    );
};
